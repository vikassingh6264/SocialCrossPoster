package com.crossposter.service;

public interface SocialPostService {
    
    /**
     * Post content to the social platform
     * @param text Platform-specific text content
     * @param mediaUrl Optional media URL
     * @param accessToken User's access token for the platform
     * @return true if successful, false otherwise
     */
    boolean post(String text, String mediaUrl, String accessToken);
    
    /**
     * Get the platform name
     * @return Platform name
     */
    String getPlatformName();
}
