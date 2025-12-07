package com.crossposter.repository;

import com.crossposter.entity.PlatformPost;
import com.crossposter.entity.PostStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PlatformPostRepository extends JpaRepository<PlatformPost, Long> {
    
    List<PlatformPost> findByPostId(Long postId);
    
    List<PlatformPost> findByStatus(PostStatus status);
}
