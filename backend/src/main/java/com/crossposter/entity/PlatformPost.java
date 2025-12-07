package com.crossposter.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "platform_posts")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class PlatformPost {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "post_id", nullable = false)
    private Post post;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 50)
    private Platform platform;
    
    @Column(name = "platform_text", nullable = false, columnDefinition = "TEXT")
    private String platformText;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 50)
    private PostStatus status = PostStatus.PENDING;
    
    @Column(name = "posted_at")
    private LocalDateTime postedAt;
    
    @Column(name = "error_message", columnDefinition = "TEXT")
    private String errorMessage;
}
