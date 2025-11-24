package com.picnest.backend.pin.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Data;

@Data
public class CreatePinRequest {

    @NotBlank
    private String title;

    private String description;

    @NotBlank
    private String imageUrl;

    private String destinationLink;

    private String category;

    // NEW — frontend sends this
    private Long boardId;
}
