package com.crossposter.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PlatformPostResponse {
    private String platform;
    private String platformText;
    private String status;
    private LocalDateTime postedAt;
    private String errorMessage;
}
