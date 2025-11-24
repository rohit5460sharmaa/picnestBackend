package com.picnest.backend.user.dto;

import lombok.Data;

@Data
public class UserDto {
    private Long id;
    private String email;
    private String username;
    private String fullName;
    private String bio;
    private String avatarUrl;
    private int followersCount;
    private int followingCount;
}
