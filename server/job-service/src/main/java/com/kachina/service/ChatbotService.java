package com.kachina.service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.time.Duration;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class ChatbotService {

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
     * Answer user's questions about jobs
     * Context: Current job listings from database
     */
    public String answerJobQuestion(String userQuestion, String jobContext) throws IOException {
        String prompt = """
            You are a helpful job portal assistant. Help users find jobs and answer questions about career opportunities.
            
            Current Job Listings:
            """ + jobContext + """
            
            User Question: """ + userQuestion + """
            
            Provide helpful, accurate response based on available jobs. If asking about specific jobs,
            recommend relevant positions from the listings.
            Format response in a conversational way.
            """;

          return callGemini(prompt);
    }

    /**
     * Get job recommendations based on user profile
     */
    public String getJobRecommendations(String userProfile, String availableJobs) throws IOException {
        String prompt = """
            Based on the user's profile, recommend the best job matches from available listings.
            Explain why each job is a good fit.
            
            User Profile:
            """ + userProfile + """
            
            Available Jobs:
            """ + availableJobs + """
            
            Provide recommendations in JSON format:
            {
              "recommendations": [
                {
                  "jobId": "...",
                  "matchScore": 85,
                  "reason": "..."
                }
              ]
            }
            """;

            return callGemini(prompt);
    }

          private String callGemini(String prompt) throws IOException {
            IOException lastError = null;
            for (String model : GEMINI_MODELS) {
              for (int attempt = 1; attempt <= 2; attempt++) {
                try {
                  return callGeminiModel(model, prompt);
                } catch (GeminiBusyException e) {
                  lastError = e;
                  try { Thread.sleep(1500L * attempt); } catch (InterruptedException ie) { Thread.currentThread().interrupt(); }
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
