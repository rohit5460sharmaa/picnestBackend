package com.picnest.backend.invitation.service;

import com.picnest.backend.board.entity.Board;
import com.picnest.backend.board.repository.BoardRepository;
import com.picnest.backend.exception.BusinessException;
import com.picnest.backend.invitation.dto.CreateInvitationRequest;
import com.picnest.backend.invitation.dto.InvitationDto;
import com.picnest.backend.invitation.entity.Invitation;
import com.picnest.backend.invitation.model.InvitationStatus;
import com.picnest.backend.invitation.model.InvitationType;
import com.picnest.backend.invitation.repository.InvitationRepository;
import com.picnest.backend.user.entity.User;
import com.picnest.backend.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.time.Instant;
import java.util.List;

@Service
@RequiredArgsConstructor
public class InvitationServiceImpl implements InvitationService {

    private final InvitationRepository invitationRepository;
    private final UserRepository userRepository;
    private final BoardRepository boardRepository;

    private User getCurrentUser() {
        String email = SecurityContextHolder.getContext().getAuthentication().getName();
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new BusinessException("User not found: " + email));
    }

    @Override
    public List<InvitationDto> getMyPendingInvitations() {
        User current = getCurrentUser();
        return invitationRepository.findByToUserAndStatus(current, InvitationStatus.PENDING)
                .stream()
                .map(this::toDto)
                .toList();
    }

    @Override
    public InvitationDto sendInvitation(CreateInvitationRequest request) {
        User fromUser = getCurrentUser();

        User toUser = userRepository.findById(request.getToUserId())
                .orElseThrow(() -> new BusinessException("Target user not found"));

        if (fromUser.getId().equals(toUser.getId())) {
            throw new BusinessException("You cannot invite yourself");
        }

        Board board = null;
        if (request.getType() == InvitationType.BOARD_COLLAB) {
            if (request.getBoardId() == null) {
                throw new BusinessException("Board ID is required for board collaboration invitations");
            }
            board = boardRepository.findById(request.getBoardId())
                    .orElseThrow(() -> new BusinessException("Board not found"));
        }

        Invitation invitation = Invitation.builder()
                .fromUser(fromUser)
                .toUser(toUser)
                .type(request.getType())
                .status(InvitationStatus.PENDING)
                .board(board)
                .message(request.getMessage())
                .createdAt(Instant.now())
                .build();

        Invitation saved = invitationRepository.save(invitation);

        return toDto(saved);
    }

    @Override
    public InvitationDto acceptInvitation(Long invitationId) {
        User current = getCurrentUser();
        Invitation invitation = invitationRepository.findById(invitationId)
                .orElseThrow(() -> new BusinessException("Invitation not found"));

        if (!invitation.getToUser().getId().equals(current.getId())) {
            throw new BusinessException("You are not allowed to respond to this invitation");
        }

        invitation.setStatus(InvitationStatus.ACCEPTED);
        invitation.setRespondedAt(Instant.now());

        if (invitation.getType() == InvitationType.BOARD_COLLAB && invitation.getBoard() != null) {
            Board board = invitation.getBoard();
            board.getCollaborators().add(current); // ensure Board has List<User> collaborators
            boardRepository.save(board);
        }

        Invitation saved = invitationRepository.save(invitation);
        return toDto(saved);
    }

    @Override
    public InvitationDto declineInvitation(Long invitationId) {
        User current = getCurrentUser();
        Invitation invitation = invitationRepository.findById(invitationId)
                .orElseThrow(() -> new BusinessException("Invitation not found"));

        if (!invitation.getToUser().getId().equals(current.getId())) {
            throw new BusinessException("You are not allowed to respond to this invitation");
        }

        invitation.setStatus(InvitationStatus.DECLINED);
        invitation.setRespondedAt(Instant.now());
        Invitation saved = invitationRepository.save(invitation);
        return toDto(saved);
    }

    private InvitationDto toDto(Invitation invitation) {
        InvitationDto dto = new InvitationDto();
        dto.setId(invitation.getId());
        dto.setType(invitation.getType());
        dto.setStatus(invitation.getStatus());
        dto.setFromUserId(invitation.getFromUser().getId());
        dto.setFromUsername(invitation.getFromUser().getUsername());
        dto.setToUserId(invitation.getToUser().getId());
        dto.setToUsername(invitation.getToUser().getUsername());
        if (invitation.getBoard() != null) {
            dto.setBoardId(invitation.getBoard().getId());
            dto.setBoardName(invitation.getBoard().getName());
        }
        dto.setMessage(invitation.getMessage());
        dto.setCreatedAt(invitation.getCreatedAt());
        return dto;
    }
}
