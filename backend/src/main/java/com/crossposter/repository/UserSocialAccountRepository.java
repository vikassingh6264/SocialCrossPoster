package com.crossposter.repository;

import com.crossposter.entity.Platform;
import com.crossposter.entity.UserSocialAccount;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UserSocialAccountRepository extends JpaRepository<UserSocialAccount, Long> {
    
    List<UserSocialAccount> findByUserId(Long userId);
    
    Optional<UserSocialAccount> findByUserIdAndPlatform(Long userId, Platform platform);
    
    void deleteByUserIdAndPlatform(Long userId, Platform platform);
    
    boolean existsByUserIdAndPlatform(Long userId, Platform platform);
}
