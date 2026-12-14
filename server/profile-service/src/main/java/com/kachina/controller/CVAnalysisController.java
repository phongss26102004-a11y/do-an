package com.kachina.controller;

import com.kachina.dto.CVAnalysisRequest;
import com.kachina.dto.CVAnalysisResponse;
import com.kachina.service.CVAnalysisService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;
import java.io.IOException;

@RestController
@RequestMapping("/api/cv-analysis")
@RequiredArgsConstructor
public class CVAnalysisController {

    private final CVAnalysisService cvAnalysisService;

    /**
     * POST /api/cv-analysis/analyze
     * Analyze CV content
     */
    @PostMapping("/analyze")
    public ResponseEntity<CVAnalysisResponse> analyzeCVContent(
            @RequestParam String cvText) {
        try {
            String analysis = cvAnalysisService.analyzeCVContent(cvText);
            return ResponseEntity.ok(CVAnalysisResponse.builder()
                    .success(true)
                    .data(analysis)
                    .build());
        } catch (IOException e) {
            return ResponseEntity.badRequest()
                    .body(CVAnalysisResponse.builder()
                            .success(false)
                            .error(e.getMessage())
                            .build());
        }
    }

    /**
     * POST /api/cv-analysis/upload
     * Upload CV file
     */
    @PostMapping("/upload")
    public ResponseEntity<CVAnalysisResponse> uploadAndAnalyzeCV(
            @RequestParam MultipartFile file) {
        try {
            String cvText = cvAnalysisService.extractTextFromCV(file);
            String analysis = cvAnalysisService.analyzeCVContent(cvText);
            return ResponseEntity.ok(CVAnalysisResponse.builder()
                    .success(true)
                    .data(analysis)
                    .build());
        } catch (IOException e) {
            return ResponseEntity.badRequest()
                    .body(CVAnalysisResponse.builder()
                            .success(false)
                            .error(e.getMessage())
                            .build());
        }
    }

    /**
     * POST /api/cv-analysis/match-job
     * Match CV with Job Description
     */
    @PostMapping("/match-job")
    public ResponseEntity<CVAnalysisResponse> matchCVWithJob(
            @RequestBody CVAnalysisRequest request) {
        try {
            String result = cvAnalysisService.matchCVWithJob(
                    request.getCvText(),
                    request.getJobDescription());
            return ResponseEntity.ok(CVAnalysisResponse.builder()
                    .success(true)
                    .data(result)
                    .build());
        } catch (IOException e) {
            return ResponseEntity.badRequest()
                    .body(CVAnalysisResponse.builder()
                            .success(false)
                            .error(e.getMessage())
                            .build());
        }
    }
}
