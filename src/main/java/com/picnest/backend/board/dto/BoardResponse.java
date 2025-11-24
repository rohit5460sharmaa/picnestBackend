package com.picnest.backend.board.dto;

import lombok.Data;

@Data
public class BoardResponse {

    private Long id;
    private String name;
    private String description;
    private boolean isPrivate;
    private String coverImageUrl;
    private Long ownerId;
    private String ownerUsername;
    private int pinCount;
    private int collaboratorCount;
}
