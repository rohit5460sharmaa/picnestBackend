package com.picnest.backend.board.service;

import java.time.Instant;
import java.util.List;

import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import com.picnest.backend.board.dto.BoardCreateRequest;
import com.picnest.backend.board.dto.BoardResponse;
import com.picnest.backend.board.dto.BoardUpdateRequest;
import com.picnest.backend.board.entity.Board;
import com.picnest.backend.board.repository.BoardRepository;
import com.picnest.backend.exception.BusinessException;
import com.picnest.backend.user.entity.User;
import com.picnest.backend.user.repository.UserRepository;

import lombok.RequiredArgsConstructor;

@Service
@RequiredArgsConstructor
public class BoardServiceImpl implements BoardService {

    private final BoardRepository boardRepository;
    private final UserRepository userRepository;

    /**
     * Resolve the currently authenticated User from the SecurityContext.
     * Handles cases where the principal is:
     *  - our User entity (set by JwtAuthenticationFilter)
     *  - a UserDetails implementation
     *  - a plain String (email/username)
     */
    private User getCurrentUser() {
        var context = SecurityContextHolder.getContext();
        if (context == null || context.getAuthentication() == null) {
            throw new BusinessException("User not authenticated");
        }

        var auth = context.getAuthentication();

        // handle anonymous authentication
        if (!auth.isAuthenticated() || "anonymousUser".equals(auth.getPrincipal())) {
            throw new BusinessException("User not authenticated");
        }

        Object principal = auth.getPrincipal();

        // principal is our User entity (from JwtAuthenticationFilter)
        if (principal instanceof User) {
            return (User) principal;
        }

        String identifier = null;

        // principal is a Spring Security UserDetails
        if (principal instanceof UserDetails) {
            UserDetails userDetails = (UserDetails) principal;
            identifier = userDetails.getUsername(); // this is email in our app
        }
        // principal is just a String (email/username)
        else if (principal instanceof String) {
            identifier = (String) principal;
        }

        if (identifier == null) {
            throw new BusinessException("User not authenticated");
        }

        // In our app, identifier is the email
        return userRepository.findByEmail(identifier)
                .orElseThrow(() -> new BusinessException("User not found: " + identifier));
    }

    @Override
    public BoardResponse createBoard(BoardCreateRequest request) {
        User owner = getCurrentUser();

        Board board = Board.builder()
                .name(request.getName())
                .description(request.getDescription())
                .isPrivate(request.isPrivate())
                .owner(owner)
                .createdAt(Instant.now())
                .build();

        Board saved = boardRepository.save(board);
        return toResponse(saved);
    }

    @Override
    public List<BoardResponse> getMyBoards() {
        User current = getCurrentUser();
        return boardRepository.findByOwnerOrCollaboratorsContains(current, current)
                .stream()
                .map(this::toResponse)
                .toList();
    }

    @Override
    public BoardResponse getBoardById(Long id) {
        Board board = boardRepository.findById(id)
                .orElseThrow(() -> new BusinessException("Board not found"));
        return toResponse(board);
    }

    @Override
    public BoardResponse updateBoard(Long id, BoardUpdateRequest request) {
        User current = getCurrentUser();
        Board board = boardRepository.findById(id)
                .orElseThrow(() -> new BusinessException("Board not found"));

        if (!board.getOwner().getId().equals(current.getId())) {
            throw new BusinessException("Only owner can update the board");
        }

        if (request.getName() != null) {
            board.setName(request.getName());
        }
        if (request.getDescription() != null) {
            board.setDescription(request.getDescription());
        }
        if (request.getIsPrivate() != null) {
            board.setPrivate(request.getIsPrivate());
        }

        board.setUpdatedAt(Instant.now());

        Board saved = boardRepository.save(board);
        return toResponse(saved);
    }

    @Override
    public void deleteBoard(Long id) {
        User current = getCurrentUser();
        Board board = boardRepository.findById(id)
                .orElseThrow(() -> new BusinessException("Board not found"));

        if (!board.getOwner().getId().equals(current.getId())) {
            throw new BusinessException("Only owner can delete the board");
        }

        boardRepository.delete(board);
    }

    private BoardResponse toResponse(Board board) {
        BoardResponse dto = new BoardResponse();
        dto.setId(board.getId());
        dto.setName(board.getName());
        dto.setDescription(board.getDescription());
        dto.setPrivate(board.isPrivate());
        dto.setCoverImageUrl(board.getCoverImageUrl());
        dto.setOwnerId(board.getOwner().getId());
        dto.setOwnerUsername(board.getOwner().getUsername());
        dto.setPinCount(board.getPins() != null ? board.getPins().size() : 0);
        dto.setCollaboratorCount(board.getCollaborators() != null ? board.getCollaborators().size() : 0);
        return dto;
    }
}
