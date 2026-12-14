package com.kachina.controller;

import com.kachina.dto.ChatbotRequest;
import com.kachina.dto.ChatbotResponse;
import com.kachina.service.ChatbotService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.io.IOException;

@RestController
@RequestMapping("/api/chatbot")
@RequiredArgsConstructor
public class ChatbotController {

    private final ChatbotService chatbotService;

    /**
     * POST /api/chatbot/ask
     * Ask chatbot questions about jobs
     */
    @PostMapping("/ask")
    public ResponseEntity<ChatbotResponse> askQuestion(
            @RequestBody ChatbotRequest request) {
        try {
            String answer = chatbotService.answerJobQuestion(
                    request.getQuestion(),
                    request.getJobContext()
            );
            return ResponseEntity.ok(ChatbotResponse.builder()
                    .success(true)
                    .answer(answer)
                    .build());
        } catch (IOException e) {
            return ResponseEntity.badRequest()
                    .body(ChatbotResponse.builder()
                            .success(false)
                            .error(e.getMessage())
                            .build());
        }
    }

    /**
     * POST /api/chatbot/recommendations
     * Get job recommendations based on user profile
     */
    @PostMapping("/recommendations")
    public ResponseEntity<ChatbotResponse> getRecommendations(
            @RequestBody ChatbotRequest request) {
        try {
            String recommendations = chatbotService.getJobRecommendations(
                    request.getUserProfile(),
                    request.getAvailableJobs()
            );
            return ResponseEntity.ok(ChatbotResponse.builder()
                    .success(true)
                    .answer(recommendations)
                    .build());
        } catch (IOException e) {
            return ResponseEntity.badRequest()
                    .body(ChatbotResponse.builder()
                            .success(false)
                            .error(e.getMessage())
                            .build());
        }
    }
}
