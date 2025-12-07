package com.crossposter.controller;

import com.crossposter.dto.PlatformStatusResponse;
import com.crossposter.security.JwtTokenProvider;
import com.crossposter.service.PlatformService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.servlet.http.HttpServletRequest;
import java.util.List;

@RestController
@RequestMapping("/api/settings")
@CrossOrigin(originPatterns = "*", allowCredentials = "true")
public class SettingsController {
    
    @Autowired
    private PlatformService platformService;
    
    @Autowired
    private JwtTokenProvider jwtTokenProvider;
    
    @GetMapping("/platforms")
    public ResponseEntity<List<PlatformStatusResponse>> getPlatforms(HttpServletRequest request) {
        Long userId = getUserIdFromRequest(request);
        List<PlatformStatusResponse> platforms = platformService.getConnectedPlatforms(userId);
        return ResponseEntity.ok(platforms);
    }
    
    @PostMapping("/connect/{platform}")
    public ResponseEntity<PlatformStatusResponse> connectPlatform(
            @PathVariable String platform,
            HttpServletRequest request) {
        Long userId = getUserIdFromRequest(request);
        PlatformStatusResponse response = platformService.connectPlatform(userId, platform);
        return ResponseEntity.ok(response);
    }
    
    @DeleteMapping("/disconnect/{platform}")
    public ResponseEntity<PlatformStatusResponse> disconnectPlatform(
            @PathVariable String platform,
            HttpServletRequest request) {
        Long userId = getUserIdFromRequest(request);
        PlatformStatusResponse response = platformService.disconnectPlatform(userId, platform);
        return ResponseEntity.ok(response);
    }
    
    private Long getUserIdFromRequest(HttpServletRequest request) {
        String bearerToken = request.getHeader("Authorization");
        if (bearerToken != null && bearerToken.startsWith("Bearer ")) {
            String token = bearerToken.substring(7);
            return jwtTokenProvider.getUserIdFromToken(token);
        }
        throw new RuntimeException("No valid token found");
    }
}
