package com.picnest.backend.user.service;

import com.picnest.backend.exception.BusinessException;
import com.picnest.backend.user.dto.UserDto;
import com.picnest.backend.user.entity.User;
import com.picnest.backend.user.repository.UserRepository;
import org.modelmapper.ModelMapper;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

@Service
public class UserServiceImpl implements UserService {

    private final UserRepository userRepository;
    private final ModelMapper modelMapper;

    public UserServiceImpl(UserRepository userRepository,
                           ModelMapper modelMapper) {
        this.userRepository = userRepository;
        this.modelMapper = modelMapper;
    }

    private User getAuthenticatedUser() {
        Object principal = SecurityContextHolder.getContext()
                .getAuthentication()
                .getPrincipal();

        if (principal instanceof User user) {
            return user;
        }
        if (principal instanceof UserDetails userDetails) {
            return userRepository.findByEmail(userDetails.getUsername())
                    .orElseThrow(() -> new BusinessException("User not found"));
        }
        if (principal instanceof String username) {
            return userRepository.findByEmail(username)
                    .orElseThrow(() -> new BusinessException("User not found"));
        }

        throw new BusinessException("User not authenticated");
    }

    @Override
    public UserDto getCurrentUserProfile() {
        User user = getAuthenticatedUser();
        return mapToDto(user);
    }

    @Override
    public UserDto getUserProfile(String username) {
        // Public profile lookup
        User user = userRepository.findByUsername(username)
                .orElseThrow(() -> new BusinessException("User not found"));
        return mapToDto(user);
    }

    private UserDto mapToDto(User user) {
        UserDto dto = modelMapper.map(user, UserDto.class);
        dto.setFollowersCount(user.getFollowers().size());
        dto.setFollowingCount(user.getFollowing().size());
        return dto;
    }
}
