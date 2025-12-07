package com.crossposter.scheduler;

import com.crossposter.entity.Post;
import com.crossposter.repository.PostRepository;
import com.crossposter.service.PostService;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.scheduling.annotation.EnableScheduling;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;
import java.util.List;

@Component
@EnableScheduling
public class PostScheduler {
    
    private static final Logger logger = LoggerFactory.getLogger(PostScheduler.class);
    
    @Autowired
    private PostRepository postRepository;
    
    @Autowired
    private PostService postService;
    
    @Value("${scheduler.enabled:true}")
    private boolean schedulerEnabled;
    
    @Scheduled(fixedRateString = "${scheduler.fixed-rate:60000}")
    public void processScheduledPosts() {
        if (!schedulerEnabled) {
            return;
        }
        
        logger.debug("Checking for scheduled posts...");
        
        LocalDateTime now = LocalDateTime.now();
        List<Post> duePosts = postRepository.findScheduledPostsDue(now);
        
        if (!duePosts.isEmpty()) {
            logger.info("Found {} scheduled posts to publish", duePosts.size());
            
            for (Post post : duePosts) {
                try {
                    logger.info("Publishing scheduled post ID: {}", post.getId());
                    postService.publishPost(post);
                    
                    // Mark as no longer scheduled
                    post.setIsScheduled(false);
                    postRepository.save(post);
                    
                } catch (Exception e) {
                    logger.error("Error publishing scheduled post {}: {}", post.getId(), e.getMessage());
                }
            }
        }
    }
}
