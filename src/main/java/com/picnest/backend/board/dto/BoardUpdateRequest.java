package com.picnest.backend.board.dto;

import lombok.Data;

@Data
public class BoardUpdateRequest {
    private String name;
    private String description;
    private Boolean isPrivate;
}
