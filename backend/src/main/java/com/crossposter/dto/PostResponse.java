package com.crossposter.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PostResponse {
    private Long id;
    private String originalText;
    private String mediaUrl;
    private Boolean isScheduled;
    private LocalDateTime scheduledTime;
    private LocalDateTime createdAt;
    private List<PlatformPostResponse> platformPosts;
}
