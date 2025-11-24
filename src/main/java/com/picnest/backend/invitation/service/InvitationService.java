package com.picnest.backend.invitation.service;

import com.picnest.backend.invitation.dto.CreateInvitationRequest;
import com.picnest.backend.invitation.dto.InvitationDto;

import java.util.List;

public interface InvitationService {

    List<InvitationDto> getMyPendingInvitations();

    InvitationDto sendInvitation(CreateInvitationRequest request);

    InvitationDto acceptInvitation(Long invitationId);

    InvitationDto declineInvitation(Long invitationId);
}
