package com.crossposter.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class CreatePostRequest {
    
    @NotBlank(message = "Post text is required")
    private String text;
    
    private String mediaUrl;
    
    @NotEmpty(message = "At least one platform must be selected")
    private List<String> platforms;
    
    private Boolean isScheduled = false;
    
    private LocalDateTime scheduledTime;
}
