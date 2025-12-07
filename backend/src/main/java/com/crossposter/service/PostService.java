package com.crossposter.service;

import com.crossposter.dto.*;
import com.crossposter.entity.*;
import com.crossposter.exception.ResourceNotFoundException;
import com.crossposter.repository.*;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class PostService {
    
    private static final Logger logger = LoggerFactory.getLogger(PostService.class);
    
    @Autowired
    private PostRepository postRepository;
    
    @Autowired
    private PlatformPostRepository platformPostRepository;
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private UserSocialAccountRepository socialAccountRepository;
    
    @Autowired
    private AiContentService aiContentService;
    
    @Autowired
    private List<SocialPostService> socialPostServices;
    
    @Transactional
    public PostResponse createPost(Long userId, CreatePostRequest request) {
        // Get user
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        
        // Create post entity
        Post post = new Post();
        post.setUser(user);
        post.setOriginalText(request.getText());
        post.setMediaUrl(request.getMediaUrl());
        post.setIsScheduled(request.getIsScheduled());
        post.setScheduledTime(request.getScheduledTime());
        
        // Save post
        post = postRepository.save(post);
        
        // Generate AI content for each platform
        AiContentResponse aiContent = aiContentService.generatePlatformVariants(request.getText());
        
        // Create platform posts
        Map<String, String> platformTexts = Map.of(
                "TWITTER", aiContent.getTwitter(),
                "LINKEDIN", aiContent.getLinkedin(),
                "INSTAGRAM", aiContent.getInstagram()
        );
        
        for (String platformName : request.getPlatforms()) {
            PlatformPost platformPost = new PlatformPost();
            platformPost.setPost(post);
            platformPost.setPlatform(Platform.valueOf(platformName));
            platformPost.setPlatformText(platformTexts.get(platformName));
            platformPost.setStatus(PostStatus.PENDING);
            
            post.getPlatformPosts().add(platformPost);
        }
        
        // Save platform posts
        post = postRepository.save(post);
        
        // If not scheduled, post immediately
        if (!request.getIsScheduled()) {
            publishPost(post);
        }
        
        return convertToResponse(post);
    }
    
    public void publishPost(Post post) {
        for (PlatformPost platformPost : post.getPlatformPosts()) {
            if (platformPost.getStatus() == PostStatus.PENDING) {
                try {
                    // Get user's access token for this platform
                    UserSocialAccount account = socialAccountRepository
                            .findByUserIdAndPlatform(post.getUser().getId(), platformPost.getPlatform())
                            .orElse(null);
                    
                    if (account == null) {
                        platformPost.setStatus(PostStatus.FAILED);
                        platformPost.setErrorMessage("Platform not connected");
                        continue;
                    }
                    
                    // Find the appropriate service
                    SocialPostService service = socialPostServices.stream()
                            .filter(s -> s.getPlatformName().equals(platformPost.getPlatform().name()))
                            .findFirst()
                            .orElse(null);
                    
                    if (service != null) {
                        boolean success = service.post(
                                platformPost.getPlatformText(),
                                post.getMediaUrl(),
                                account.getAccessToken()
                        );
                        
                        if (success) {
                            platformPost.setStatus(PostStatus.POSTED);
                            platformPost.setPostedAt(LocalDateTime.now());
                        } else {
                            platformPost.setStatus(PostStatus.FAILED);
                            platformPost.setErrorMessage("Failed to post");
                        }
                    }
                } catch (Exception e) {
                    logger.error("Error posting to {}: {}", platformPost.getPlatform(), e.getMessage());
                    platformPost.setStatus(PostStatus.FAILED);
                    platformPost.setErrorMessage(e.getMessage());
                }
            }
        }
        
        postRepository.save(post);
    }
    
    public List<PostResponse> getUserPosts(Long userId) {
        List<Post> posts = postRepository.findByUserIdOrderByCreatedAtDesc(userId);
        return posts.stream()
                .map(this::convertToResponse)
                .collect(Collectors.toList());
    }
    
    public PostResponse getPostById(Long userId, Long postId) {
        Post post = postRepository.findById(postId)
                .orElseThrow(() -> new ResourceNotFoundException("Post not found"));
        
        if (!post.getUser().getId().equals(userId)) {
            throw new ResourceNotFoundException("Post not found");
        }
        
        return convertToResponse(post);
    }
    
    private PostResponse convertToResponse(Post post) {
        PostResponse response = new PostResponse();
        response.setId(post.getId());
        response.setOriginalText(post.getOriginalText());
        response.setMediaUrl(post.getMediaUrl());
        response.setIsScheduled(post.getIsScheduled());
        response.setScheduledTime(post.getScheduledTime());
        response.setCreatedAt(post.getCreatedAt());
        
        List<PlatformPostResponse> platformResponses = post.getPlatformPosts().stream()
                .map(pp -> new PlatformPostResponse(
                        pp.getPlatform().name(),
                        pp.getPlatformText(),
                        pp.getStatus().name(),
                        pp.getPostedAt(),
                        pp.getErrorMessage()
                ))
                .collect(Collectors.toList());
        
        response.setPlatformPosts(platformResponses);
        return response;
    }
}
