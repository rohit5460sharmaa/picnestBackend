package com.picnest.backend.user.service;

import com.picnest.backend.user.dto.UserDto;

public interface UserService {
    UserDto getCurrentUserProfile();
    UserDto getUserProfile(String username);
}
