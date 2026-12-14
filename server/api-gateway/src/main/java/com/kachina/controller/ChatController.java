package com.kachina.controller;

import com.kachina.dto.ChatMessageDTO;
import com.kachina.entity.ChatMessage;
import com.kachina.repository.ChatMessageRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.messaging.handler.annotation.MessageMapping;
import org.springframework.messaging.handler.annotation.Payload;
import org.springframework.messaging.simp.SimpMessagingTemplate;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import java.util.List;
import java.util.stream.Collectors;

@Slf4j
@Controller
public class ChatController {

    private final SimpMessagingTemplate simpMessagingTemplate;
    private final ChatMessageRepository chatMessageRepository;

    public ChatController(SimpMessagingTemplate simpMessagingTemplate,
                        ChatMessageRepository chatMessageRepository) {
        this.simpMessagingTemplate = simpMessagingTemplate;
        this.chatMessageRepository = chatMessageRepository;
    }

    /**
     * Handle message sending
     * Endpoint: /app/chat/send
     * Message topic: /topic/messages/{receiverId}
     */
    @MessageMapping("/chat/send")
    public void sendMessage(@Payload ChatMessageDTO chatMessage) {
        log.info("Sending message from {} to {}", chatMessage.getSenderId(), chatMessage.getReceiverId());
        
        // Save message to database
        ChatMessage savedMessage = chatMessageRepository.save(ChatMessage.builder()
                .senderId(chatMessage.getSenderId())
                .receiverId(chatMessage.getReceiverId())
                .message(chatMessage.getMessage())
                .build());

        // Send to specific user
        simpMessagingTemplate.convertAndSendToUser(
                chatMessage.getReceiverId().toString(),
                "/queue/messages",
                chatMessage
        );

        // Also send to topic for receiver to subscribe
        simpMessagingTemplate.convertAndSend(
                "/topic/messages/" + chatMessage.getReceiverId(),
                chatMessage
        );
    }

    /**
     * Get conversation history
     */
    @RestController
    @RequestMapping("/api/chat")
    @RequiredArgsConstructor
    public static class ChatRestController {
        private final ChatMessageRepository chatMessageRepository;

        @GetMapping("/history/{userId}/{otherId}")
        public List<ChatMessageDTO> getConversation(
                @PathVariable String userId,
                @PathVariable String otherId) {
            return chatMessageRepository.findConversation(userId, otherId)
                    .stream()
                    .map(msg -> ChatMessageDTO.builder()
                            .senderId(msg.getSenderId())
                            .receiverId(msg.getReceiverId())
                            .message(msg.getMessage())
                            .createdAt(msg.getCreatedAt())
                            .build())
                    .collect(Collectors.toList());
        }
    }
}
