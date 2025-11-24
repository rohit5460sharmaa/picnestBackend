package com.picnest.backend.pin.dto;

import lombok.Data;

@Data
public class PinDto {
    private Long id;
    private String title;
    private String description;
    private String imageUrl;
    private String destinationLink;
    private String category;
    private boolean sponsored;
    private String ownerUsername;
    private Long boardId;
    private String boardName;

}
