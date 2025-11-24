package com.picnest.backend.invitation.dto;

import com.picnest.backend.invitation.model.InvitationType;
import jakarta.validation.constraints.NotNull;
import lombok.Data;

@Data
public class CreateInvitationRequest {

    @NotNull
    private Long toUserId;

    @NotNull
    private InvitationType type;  // BOARD_COLLAB or CONNECTION

    private Long boardId;         // required if type = BOARD_COLLAB

    private String message;
}
