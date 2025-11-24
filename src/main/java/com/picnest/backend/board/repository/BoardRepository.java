package com.picnest.backend.board.repository;

import com.picnest.backend.board.entity.Board;
import com.picnest.backend.user.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BoardRepository extends JpaRepository<Board, Long> {

    List<Board> findByOwner(User owner);

    List<Board> findByOwnerOrCollaboratorsContains(User owner, User collaborator);

    List<Board> findByNameContainingIgnoreCase(String keyword);
}
