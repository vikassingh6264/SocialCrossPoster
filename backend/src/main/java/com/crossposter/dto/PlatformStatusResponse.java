package com.crossposter.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@NoArgsConstructor
@AllArgsConstructor
public class PlatformStatusResponse {
    private String platform;
    private boolean connected;
    private LocalDateTime connectedAt;
}
