package com.kachina.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.apache.pdfbox.Loader;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import org.apache.poi.hwpf.HWPFDocument;
import org.apache.poi.hwpf.extractor.WordExtractor;
import org.apache.poi.xwpf.extractor.XWPFWordExtractor;
import org.apache.poi.xwpf.usermodel.XWPFDocument;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.nio.charset.StandardCharsets;
import java.time.Duration;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class CVAnalysisService {

    @Value("${gemini.api.key:}")
    private String geminiApiKey;

    private static final String GEMINI_MODEL = "gemini-2.5-flash";
    // Model du phong khi model chinh qua tai (503) hoac het quota (429)
    private static final List<String> GEMINI_MODELS = List.of(GEMINI_MODEL, "gemini-2.5-flash-lite", "gemini-2.0-flash");
        private static final String GEMINI_URL_TEMPLATE =
            "https://generativelanguage.googleapis.com/v1beta/models/%s:generateContent?key=%s";

        private final HttpClient httpClient = HttpClient.newBuilder()
            .connectTimeout(Duration.ofSeconds(10))
            .build();
        private final ObjectMapper objectMapper = new ObjectMapper();

    /**
     * Phân tích CV bằng Gemini API
     * Returns: Job fit analysis, skills detected, experience level
     */
    public String analyzeCVContent(String cvText) throws IOException {
        String prompt = """
            Analyze this CV. Answer in Vietnamese. Return ONLY one JSON object (no markdown) with exactly these keys:
            {
              "score": number from 0 to 100 (overall CV quality / job fit),
              "experience_level": "Junior" | "Middle" | "Senior",
              "summary": short overall assessment (1-2 sentences),
              "key_skills": array of skills found in the CV,
              "strengths": array of strengths,
              "improvements": array of concrete suggestions to improve the CV,
              "recommended_roles": array of suitable job titles
            }

            CV Content:
            """ + cvText;

        return callGemini(prompt);
    }

    /**
     * So sánh CV với Job Description
     */
    public String matchCVWithJob(String cvText, String jobDescription) throws IOException {
        String prompt = """
            Compare the CV with the job description and provide:
            1. Match percentage (0-100)
            2. Matching skills
            3. Missing skills for this role
            4. Candidate readiness level
            5. Top 3 recommendations
            
            CV:
            """ + cvText + """
            
            Job Description:
            """ + jobDescription;

        return callGemini(prompt);
    }

    /**
     * Xử lý file PDF/DOC CV
     */
    public String extractTextFromCV(MultipartFile file) throws IOException {
        String name = file.getOriginalFilename() == null ? "" : file.getOriginalFilename().toLowerCase();
        String cvText;
        try {
            if (name.endsWith(".pdf")) {
                try (PDDocument doc = Loader.loadPDF(file.getBytes())) {
                    cvText = new PDFTextStripper().getText(doc);
                }
            } else if (name.endsWith(".docx")) {
                try (XWPFDocument doc = new XWPFDocument(file.getInputStream());
                     XWPFWordExtractor extractor = new XWPFWordExtractor(doc)) {
                    cvText = extractor.getText();
                }
            } else if (name.endsWith(".doc")) {
                try (HWPFDocument doc = new HWPFDocument(file.getInputStream());
                     WordExtractor extractor = new WordExtractor(doc)) {
                    cvText = extractor.getText();
                }
            } else {
                cvText = new String(file.getBytes(), StandardCharsets.UTF_8);
            }
        } catch (IOException | RuntimeException e) {
            throw new IOException("Không đọc được file CV. Hãy dùng file PDF, DOC hoặc DOCX hợp lệ.", e);
        }
        if (cvText == null || cvText.isBlank()) {
            throw new IOException("File CV không có nội dung chữ (có thể là ảnh scan). Hãy dán nội dung CV vào ô bên dưới.");
        }
        return cvText;
    }

    private String callGemini(String prompt) throws IOException {
        IOException lastError = null;
        for (String model : GEMINI_MODELS) {
            for (int attempt = 1; attempt <= 2; attempt++) {
                try {
                    return callGeminiModel(model, prompt);
                } catch (GeminiBusyException e) {
                    lastError = e;
                    sleepQuietly(1500L * attempt);
                } catch (IOException e) {
                    lastError = e;
                    break; // loi khac (vd model khong ton tai) -> thu model tiep theo
                }
            }
        }
        throw new IOException("Dịch vụ AI đang quá tải, vui lòng thử lại sau ít phút.", lastError);
    }

    private static class GeminiBusyException extends IOException {
        GeminiBusyException(String message) { super(message); }
    }

    private static void sleepQuietly(long ms) {
        try { Thread.sleep(ms); } catch (InterruptedException e) { Thread.currentThread().interrupt(); }
    }

    private String callGeminiModel(String model, String prompt) throws IOException {
        try {
            String endpoint = String.format(GEMINI_URL_TEMPLATE, model, geminiApiKey);

            Map<String, Object> textPart = new HashMap<>();
            textPart.put("text", prompt);

            Map<String, Object> content = new HashMap<>();
            content.put("parts", List.of(textPart));

            Map<String, Object> body = new HashMap<>();
            body.put("contents", List.of(content));

            String payload = objectMapper.writeValueAsString(body);

            HttpRequest request = HttpRequest.newBuilder()
                    .uri(URI.create(endpoint))
                    .header("Content-Type", "application/json")
                    .timeout(Duration.ofSeconds(30))
                    .POST(HttpRequest.BodyPublishers.ofString(payload))
                    .build();

            HttpResponse<String> response = httpClient.send(request, HttpResponse.BodyHandlers.ofString());

            int code = response.statusCode();
            if (code == 429 || code == 500 || code == 503) {
                throw new GeminiBusyException("Gemini API error " + code + " (" + model + ")");
            }
            if (code >= 400) {
                throw new IOException("Gemini API error " + code + ": " + response.body());
            }

            JsonNode root = objectMapper.readTree(response.body());
            // Gemini co the tra ve nhieu "parts": ghep tat ca (bo qua phan "thought")
            StringBuilder text = new StringBuilder();
            for (JsonNode part : root.path("candidates").path(0).path("content").path("parts")) {
                if (part.path("thought").asBoolean(false)) continue;
                text.append(part.path("text").asText(""));
            }

            if (text.toString().isBlank()) {
                throw new IOException("Gemini API returned empty response");
            }

            return text.toString();
        } catch (InterruptedException e) {
            Thread.currentThread().interrupt();
            throw new IOException("Gemini API request interrupted", e);
        }
    }
}
