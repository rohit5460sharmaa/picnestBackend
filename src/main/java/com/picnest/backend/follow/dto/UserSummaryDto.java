package com.picnest.backend.follow.dto;


import lombok.Data;

@Data
public class UserSummaryDto {
    private Long id;
    private String username;
    private String fullName;
    private String profileImageUrl;
}
