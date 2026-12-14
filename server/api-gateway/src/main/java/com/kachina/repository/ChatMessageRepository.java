package com.kachina.repository;

import com.kachina.entity.ChatMessage;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ChatMessageRepository extends JpaRepository<ChatMessage, Long> {
    
    @Query("SELECT m FROM ChatMessage m WHERE " +
           "(m.senderId = :userId AND m.receiverId = :otherId) OR " +
           "(m.senderId = :otherId AND m.receiverId = :userId) " +
           "ORDER BY m.createdAt ASC")
    List<ChatMessage> findConversation(String userId, String otherId);

    List<ChatMessage> findTop50BySenderIdAndReceiverIdOrderByCreatedAtDesc(String senderId, String receiverId);
}
