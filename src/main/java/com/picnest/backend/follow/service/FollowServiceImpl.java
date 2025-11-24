package com.picnest.backend.follow.service;

import com.picnest.backend.exception.BusinessException;
import com.picnest.backend.follow.dto.UserSummaryDto;
import com.picnest.backend.follow.entity.Follow;
import com.picnest.backend.follow.repository.FollowRepository;
import com.picnest.backend.user.entity.User;
import com.picnest.backend.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class FollowServiceImpl implements FollowService {

    private final FollowRepository followRepository;
    private final UserRepository userRepository;

    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new BusinessException("User not found: " + email));
    }

    @Override
    public void followUser(Long targetUserId) {
        User current = getCurrentUser();
        if (current.getId().equals(targetUserId)) {
            throw new BusinessException("You cannot follow yourself");
        }

        User target = userRepository.findById(targetUserId)
                .orElseThrow(() -> new BusinessException("Target user not found"));

        if (followRepository.existsByFollowerAndFollowing(current, target)) {
            return; // already following
        }

        Follow follow = Follow.builder()
                .follower(current)
                .following(target)
                .build();
        followRepository.save(follow);
    }

    @Override
    public void unfollowUser(Long targetUserId) {
        User current = getCurrentUser();
        User target = userRepository.findById(targetUserId)
                .orElseThrow(() -> new BusinessException("Target user not found"));

        followRepository.findByFollowerAndFollowing(current, target)
                .ifPresent(followRepository::delete);
    }

    @Override
    public List<UserSummaryDto> getMyFollowers() {
        User current = getCurrentUser();
        return followRepository.findByFollowing(current)
                .stream()
                .map(f -> toUserSummary(f.getFollower()))
                .toList();
    }

    @Override
    public List<UserSummaryDto> getMyFollowing() {
        User current = getCurrentUser();
        return followRepository.findByFollower(current)
                .stream()
                .map(f -> toUserSummary(f.getFollowing()))
                .toList();
    }

    private UserSummaryDto toUserSummary(User user) {
        UserSummaryDto dto = new UserSummaryDto();
        dto.setId(user.getId());
        dto.setUsername(user.getUsername());          // adjust to your field names
        dto.setFullName(user.getFullName());          // or user.getName()
        dto.setProfileImageUrl(user.getAvatarUrl()); // if you have this
        return dto;
    }
}
