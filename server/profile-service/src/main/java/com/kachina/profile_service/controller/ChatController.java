package com.kachina.profile_service.controller;

import com.kachina.profile_service.dto.ChatMessageDTO;
import com.kachina.profile_service.entity.ChatMessage;
import com.kachina.profile_service.repository.ChatMessageRepository;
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

    @MessageMapping("/chat/send")
    public void sendMessage(@Payload ChatMessageDTO chatMessage) {
        log.info("Sending message from {} to {}", chatMessage.getSenderId(), chatMessage.getReceiverId());
        
        chatMessageRepository.save(ChatMessage.builder()
                .senderId(chatMessage.getSenderId())
                .receiverId(chatMessage.getReceiverId())
                .message(chatMessage.getMessage())
                .build());

        simpMessagingTemplate.convertAndSend(
                "/topic/messages/" + chatMessage.getReceiverId(),
                chatMessage
        );
    }

    @RestController
    @RequestMapping("/chat")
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
