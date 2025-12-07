package com.crossposter.controller;

import com.crossposter.security.JwtTokenProvider;
import com.crossposter.service.PlatformService;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;

@RestController
@RequestMapping("/api/oauth")
@CrossOrigin(originPatterns = "*", allowCredentials = "true")
public class OAuthController {
    
    @Autowired
    private PlatformService platformService;
    
    @Autowired
    private JwtTokenProvider jwtTokenProvider;
    
    @Value("${frontend.url:http://localhost:5174}")
    private String frontendUrl;
    
    // OAuth Configuration - In production, these should be in environment variables
    private static final String TWITTER_CLIENT_ID = "YOUR_TWITTER_CLIENT_ID";
    private static final String LINKEDIN_CLIENT_ID = "YOUR_LINKEDIN_CLIENT_ID";
    private static final String INSTAGRAM_CLIENT_ID = "YOUR_INSTAGRAM_CLIENT_ID";
    private static final String FACEBOOK_CLIENT_ID = "YOUR_FACEBOOK_APP_ID";
    
    /**
     * Initiates OAuth flow by redirecting to the platform's authorization URL
     */
    @GetMapping("/connect/{platform}")
    public void connectPlatform(
            @PathVariable String platform,
            @RequestParam(required = false) String token,
            HttpServletRequest request,
            HttpServletResponse response) throws IOException {
        
        Long userId;
        
        // Try to get userId from token parameter or Authorization header
        if (token != null && !token.isEmpty()) {
            userId = jwtTokenProvider.getUserIdFromToken(token);
        } else {
            userId = getUserIdFromRequest(request);
        }
        
        String redirectUri = "http://localhost:8080/api/oauth/callback/" + platform;
        String state = userId + "_" + System.currentTimeMillis(); // Include userId in state for security
        
        String authUrl = getAuthorizationUrl(platform, redirectUri, state);
        
        if (authUrl != null) {
            response.sendRedirect(authUrl);
        } else {
            response.sendError(HttpServletResponse.SC_BAD_REQUEST, "Unsupported platform: " + platform);
        }
    }
    
    /**
     * Handles OAuth callback from social media platforms
     */
    @GetMapping("/callback/{platform}")
    public void handleCallback(
            @PathVariable String platform,
            @RequestParam(required = false) String code,
            @RequestParam(required = false) String state,
            @RequestParam(required = false) String error,
            HttpServletResponse response) throws IOException {
        
        if (error != null) {
            // User denied authorization
            response.sendRedirect(frontendUrl + "/settings?error=" + URLEncoder.encode("Authorization denied", StandardCharsets.UTF_8));
            return;
        }
        
        if (code == null || state == null) {
            response.sendRedirect(frontendUrl + "/settings?error=" + URLEncoder.encode("Invalid callback", StandardCharsets.UTF_8));
            return;
        }
        
        try {
            // Extract userId from state
            Long userId = Long.parseLong(state.split("_")[0]);
            
            // Exchange code for access token (this would be platform-specific)
            // For now, we'll just mark the platform as connected
            platformService.connectPlatform(userId, platform);
            
            // Redirect back to frontend with success
            response.sendRedirect(frontendUrl + "/settings?success=" + URLEncoder.encode("Successfully connected to " + platform, StandardCharsets.UTF_8));
            
        } catch (Exception e) {
            response.sendRedirect(frontendUrl + "/settings?error=" + URLEncoder.encode("Failed to connect: " + e.getMessage(), StandardCharsets.UTF_8));
        }
    }
    
    /**
     * Generates the authorization URL for each platform
     */
    private String getAuthorizationUrl(String platform, String redirectUri, String state) {
        String encodedRedirectUri = URLEncoder.encode(redirectUri, StandardCharsets.UTF_8);
        String encodedState = URLEncoder.encode(state, StandardCharsets.UTF_8);
        
        switch (platform.toUpperCase()) {
            case "TWITTER":
                // Twitter OAuth 2.0
                return String.format(
                    "https://twitter.com/i/oauth2/authorize?response_type=code&client_id=%s&redirect_uri=%s&scope=tweet.read%%20tweet.write%%20users.read&state=%s&code_challenge=challenge&code_challenge_method=plain",
                    TWITTER_CLIENT_ID, encodedRedirectUri, encodedState
                );
                
            case "LINKEDIN":
                // LinkedIn OAuth 2.0
                return String.format(
                    "https://www.linkedin.com/oauth/v2/authorization?response_type=code&client_id=%s&redirect_uri=%s&scope=r_liteprofile%%20w_member_social&state=%s",
                    LINKEDIN_CLIENT_ID, encodedRedirectUri, encodedState
                );
                
            case "INSTAGRAM":
                // Instagram Basic Display API
                return String.format(
                    "https://api.instagram.com/oauth/authorize?client_id=%s&redirect_uri=%s&scope=user_profile,user_media&response_type=code&state=%s",
                    INSTAGRAM_CLIENT_ID, encodedRedirectUri, encodedState
                );
                
            case "FACEBOOK":
                // Facebook OAuth 2.0
                return String.format(
                    "https://www.facebook.com/v18.0/dialog/oauth?client_id=%s&redirect_uri=%s&scope=pages_manage_posts,pages_read_engagement&state=%s",
                    FACEBOOK_CLIENT_ID, encodedRedirectUri, encodedState
                );
                
            case "TIKTOK":
                // TikTok OAuth (requires app setup)
                return "https://www.tiktok.com/auth/authorize/?client_key=YOUR_CLIENT_KEY&response_type=code&scope=user.info.basic,video.list&redirect_uri=" + encodedRedirectUri + "&state=" + encodedState;
                
            case "YOUTUBE":
                // YouTube (Google OAuth)
                return "https://accounts.google.com/o/oauth2/v2/auth?client_id=YOUR_CLIENT_ID&redirect_uri=" + encodedRedirectUri + "&response_type=code&scope=https://www.googleapis.com/auth/youtube.upload&state=" + encodedState;
                
            case "PINTEREST":
                // Pinterest OAuth
                return "https://www.pinterest.com/oauth/?client_id=YOUR_CLIENT_ID&redirect_uri=" + encodedRedirectUri + "&response_type=code&scope=boards:read,pins:read,pins:write&state=" + encodedState;
                
            case "THREADS":
                // Threads uses Instagram's API
                return String.format(
                    "https://api.instagram.com/oauth/authorize?client_id=%s&redirect_uri=%s&scope=user_profile,user_media&response_type=code&state=%s",
                    INSTAGRAM_CLIENT_ID, encodedRedirectUri, encodedState
                );
                
            default:
                return null;
        }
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
