package com.crossposter.service.impl;

import com.crossposter.service.SocialPostService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.stereotype.Service;

@Service
public class InstagramPostService implements SocialPostService {
    
    private static final Logger logger = LoggerFactory.getLogger(InstagramPostService.class);
    
    @Override
    public boolean post(String text, String mediaUrl, String accessToken) {
        logger.info("=== INSTAGRAM POST (SIMULATED) ===");
        logger.info("Text: {}", text);
        logger.info("Media: {}", mediaUrl);
        logger.info("Token: {}...", accessToken != null ? accessToken.substring(0, Math.min(10, accessToken.length())) : "null");
        
        // TODO: Replace with real Instagram Graph API call
        // Example structure:
        // POST https://graph.facebook.com/v18.0/{ig-user-id}/media
        // Then publish with POST https://graph.facebook.com/v18.0/{ig-user-id}/media_publish
        
        // Simulate success
        return true;
    }
    
    @Override
    public String getPlatformName() {
        return "INSTAGRAM";
    }
}
