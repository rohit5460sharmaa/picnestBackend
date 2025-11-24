package com.picnest.backend.board.service;

import com.picnest.backend.board.dto.BoardCreateRequest;
import com.picnest.backend.board.dto.BoardResponse;
import com.picnest.backend.board.dto.BoardUpdateRequest;

import java.util.List;

public interface BoardService {

    BoardResponse createBoard(BoardCreateRequest request);

    List<BoardResponse> getMyBoards();

    BoardResponse getBoardById(Long id);

    BoardResponse updateBoard(Long id, BoardUpdateRequest request);

    void deleteBoard(Long id);
}
