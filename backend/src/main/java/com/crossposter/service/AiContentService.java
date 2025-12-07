package com.crossposter.service;

import com.crossposter.dto.AiContentResponse;
import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class AiContentService {
    
    private static final Logger logger = LoggerFactory.getLogger(AiContentService.class);
    
    @Value("${openai.api.key}")
    private String openaiApiKey;
    
    @Value("${openai.api.url}")
    private String openaiApiUrl;
    
    @Value("${openai.model}")
    private String openaiModel;
    
    private final WebClient webClient;
    private final ObjectMapper objectMapper;
    
    public AiContentService(WebClient.Builder webClientBuilder, ObjectMapper objectMapper) {
        this.webClient = webClientBuilder.build();
        this.objectMapper = objectMapper;
    }
    
    public AiContentResponse generatePlatformVariants(String originalText) {
        try {
            String systemPrompt = "You are a social media content optimization assistant. " +
                    "Convert the following post separately for:\n" +
                    "1. Twitter (max 280 characters, engaging, concise)\n" +
                    "2. LinkedIn (professional and clear)\n" +
                    "3. Instagram (casual, emojis, and 3-7 relevant hashtags)\n\n" +
                    "Return output in this exact JSON format only:\n" +
                    "{\"twitter\": \"...\", \"linkedin\": \"...\", \"instagram\": \"...\"}";
            
            String userPrompt = "Original Post:\n" + originalText;
            
            Map<String, Object> requestBody = new HashMap<>();
            requestBody.put("model", openaiModel);
            requestBody.put("messages", List.of(
                    Map.of("role", "system", "content", systemPrompt),
                    Map.of("role", "user", "content", userPrompt)
            ));
            requestBody.put("temperature", 0.7);
            
            String response = webClient.post()
                    .uri(openaiApiUrl)
                    .header("Authorization", "Bearer " + openaiApiKey)
                    .header("Content-Type", "application/json")
                    .bodyValue(requestBody)
                    .retrieve()
                    .bodyToMono(String.class)
                    .block();
            
            // Parse OpenAI response
            JsonNode root = objectMapper.readTree(response);
            String content = root.path("choices").get(0).path("message").path("content").asText();
            
            // Parse the JSON content from OpenAI
            return objectMapper.readValue(content, AiContentResponse.class);
            
        } catch (Exception e) {
            logger.error("Error calling OpenAI API: {}", e.getMessage());
            // Return fallback content if API fails
            return createFallbackContent(originalText);
        }
    }
    
    private AiContentResponse createFallbackContent(String originalText) {
        // Simple fallback if OpenAI fails
        String truncated = originalText.length() > 280 ? originalText.substring(0, 277) + "..." : originalText;
        
        AiContentResponse response = new AiContentResponse();
        response.setTwitter(truncated);
        response.setLinkedin(originalText);
        response.setInstagram(originalText + " #socialmedia #content");
        
        return response;
    }
}
