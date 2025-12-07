package com.crossposter.entity;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "user_social_accounts", 
       uniqueConstraints = @UniqueConstraint(columnNames = {"user_id", "platform"}))
@Data
@NoArgsConstructor
@AllArgsConstructor
public class UserSocialAccount {
    
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;
    
    @Enumerated(EnumType.STRING)
    @Column(nullable = false, length = 50)
    private Platform platform;
    
    @Column(name = "access_token", nullable = false, length = 500)
    private String accessToken;
    
    @Column(name = "refresh_token", length = 500)
    private String refreshToken;
    
    @Column(name = "connected_at", nullable = false, updatable = false)
    private LocalDateTime connectedAt;
    
    @PrePersist
    protected void onCreate() {
        connectedAt = LocalDateTime.now();
    }
}
