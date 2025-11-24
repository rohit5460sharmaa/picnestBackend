package com.picnest.backend.board.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class BoardCreateRequest {

    @NotBlank(message = "Please provide a valid board name")
    private String name;

    private String description;

    private boolean isPrivate;
}
