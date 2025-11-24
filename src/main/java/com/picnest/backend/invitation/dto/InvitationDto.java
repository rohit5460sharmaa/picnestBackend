package com.picnest.backend.invitation.dto;

import com.picnest.backend.invitation.model.InvitationStatus;
import com.picnest.backend.invitation.model.InvitationType;
import lombok.Data;

import java.time.Instant;

@Data
public class InvitationDto {

    private Long id;
    private InvitationType type;
    private InvitationStatus status;
    private Long fromUserId;
    private String fromUsername;
    private Long toUserId;
    private String toUsername;
    private Long boardId;
    private String boardName;
    private String message;
    private Instant createdAt;
}
