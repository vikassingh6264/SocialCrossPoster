package com.crossposter.service;

import com.crossposter.dto.PlatformStatusResponse;
import com.crossposter.entity.Platform;
import com.crossposter.entity.User;
import com.crossposter.entity.UserSocialAccount;
import com.crossposter.exception.DuplicateResourceException;
import com.crossposter.exception.ResourceNotFoundException;
import com.crossposter.repository.UserRepository;
import com.crossposter.repository.UserSocialAccountRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Service
public class PlatformService {
    
    @Autowired
    private UserRepository userRepository;
    
    @Autowired
    private UserSocialAccountRepository socialAccountRepository;
    
    public List<PlatformStatusResponse> getConnectedPlatforms(Long userId) {
        // Verify user exists
        if (!userRepository.existsById(userId)) {
            throw new ResourceNotFoundException("User not found");
        }
        
        // Get all connected accounts for user
        List<UserSocialAccount> connectedAccounts = socialAccountRepository.findByUserId(userId);
        
        // Create response for all platforms
        List<PlatformStatusResponse> responses = new ArrayList<>();
        
        for (Platform platform : Platform.values()) {
            UserSocialAccount account = connectedAccounts.stream()
                    .filter(acc -> acc.getPlatform() == platform)
                    .findFirst()
                    .orElse(null);
            
            if (account != null) {
                responses.add(new PlatformStatusResponse(
                        platform.name(),
                        true,
                        account.getConnectedAt()
                ));
            } else {
                responses.add(new PlatformStatusResponse(
                        platform.name(),
                        false,
                        null
                ));
            }
        }
        
        return responses;
    }
    
    @Transactional
    public PlatformStatusResponse connectPlatform(Long userId, String platformName) {
        // Verify user exists
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        
        // Validate platform
        Platform platform;
        try {
            platform = Platform.valueOf(platformName.toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new IllegalArgumentException("Invalid platform: " + platformName);
        }
        
        // Check if already connected
        if (socialAccountRepository.existsByUserIdAndPlatform(userId, platform)) {
            throw new DuplicateResourceException("Platform already connected");
        }
        
        // Create new connection with dummy tokens
        UserSocialAccount account = new UserSocialAccount();
        account.setUser(user);
        account.setPlatform(platform);
        account.setAccessToken("dummy_access_token_" + UUID.randomUUID());
        account.setRefreshToken("dummy_refresh_token_" + UUID.randomUUID());
        
        UserSocialAccount savedAccount = socialAccountRepository.save(account);
        
        return new PlatformStatusResponse(
                platform.name(),
                true,
                savedAccount.getConnectedAt()
        );
    }
    
    @Transactional
    public PlatformStatusResponse disconnectPlatform(Long userId, String platformName) {
        // Verify user exists
        if (!userRepository.existsById(userId)) {
            throw new ResourceNotFoundException("User not found");
        }
        
        // Validate platform
        Platform platform;
        try {
            platform = Platform.valueOf(platformName.toUpperCase());
        } catch (IllegalArgumentException e) {
            throw new IllegalArgumentException("Invalid platform: " + platformName);
        }
        
        // Check if platform is connected
        if (!socialAccountRepository.existsByUserIdAndPlatform(userId, platform)) {
            throw new ResourceNotFoundException("Platform not connected");
        }
        
        // Delete connection
        socialAccountRepository.deleteByUserIdAndPlatform(userId, platform);
        
        return new PlatformStatusResponse(
                platform.name(),
                false,
                null
        );
    }
}
