package com.picnest.backend.invitation.repository;

import com.picnest.backend.invitation.entity.Invitation;
import com.picnest.backend.invitation.model.InvitationStatus;
import com.picnest.backend.user.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface InvitationRepository extends JpaRepository<Invitation, Long> {

    List<Invitation> findByToUserAndStatus(User toUser, InvitationStatus status);
}
