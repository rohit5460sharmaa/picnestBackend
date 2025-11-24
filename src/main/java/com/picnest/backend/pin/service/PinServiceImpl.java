package com.picnest.backend.pin.service;

import java.util.List;

import org.modelmapper.ModelMapper;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.stereotype.Service;

import com.picnest.backend.board.entity.Board;
import com.picnest.backend.board.repository.BoardRepository;
import com.picnest.backend.exception.BusinessException;
import com.picnest.backend.pin.dto.CreatePinRequest;
import com.picnest.backend.pin.dto.PinDto;
import com.picnest.backend.pin.entity.Pin;
import com.picnest.backend.pin.repository.PinRepository;
import com.picnest.backend.user.entity.User;
import com.picnest.backend.user.repository.UserRepository;

@Service
public class PinServiceImpl implements PinService {

	private final PinRepository pinRepository;
	private final ModelMapper modelMapper;
	private final BoardRepository boardRepository;

	private static final Logger logger = LoggerFactory.getLogger(PinService.class);

	private final UserRepository userRepository;

	public PinServiceImpl(PinRepository pinRepository, ModelMapper modelMapper, UserRepository userRepository,
			BoardRepository boardRepository) {
		this.pinRepository = pinRepository;
		this.modelMapper = modelMapper;
		this.userRepository = userRepository;
		this.boardRepository = boardRepository;
	}

	@Override
	public PinDto createPin(CreatePinRequest request) {
		User owner = null;

		var context = SecurityContextHolder.getContext();
		if (context != null) {
			var auth = context.getAuthentication();
			if (auth != null && auth.isAuthenticated() && !"anonymousUser".equals(auth.getPrincipal())) {
				Object principal = auth.getPrincipal();
				if (principal instanceof User) {
					owner = (User) principal;
				} else if (principal instanceof UserDetails userDetails) {
					owner = userRepository.findByEmail(userDetails.getUsername()).orElse(null);
				} else if (principal instanceof String username) {
					owner = userRepository.findByEmail(username).orElse(null);
				}
			}
		}

		logger.info("inside the createPin function");

		Pin pin = Pin.builder().title(request.getTitle()).description(request.getDescription())
				.imageUrl(request.getImageUrl()).destinationLink(request.getDestinationLink())
				.category(request.getCategory()).owner(owner).build();

		// 🔥 NEW — Assign board if boardId was sent
		if (request.getBoardId() != null) {
			Board board = boardRepository.findById(request.getBoardId())
					.orElseThrow(() -> new BusinessException("Board not found"));
			pin.setBoard(board);

			// Set board cover image if empty (good UX)
			if (board.getCoverImageUrl() == null || board.getCoverImageUrl().isEmpty()) {
				board.setCoverImageUrl(request.getImageUrl());
				boardRepository.save(board);
			}
		}

		logger.info("before saving");
		Pin saved = pinRepository.save(pin);
		logger.info("Saved pin: {}", saved);

		return toDto(saved);
	}

	@Override
	public List<PinDto> getAllPins() {
		return pinRepository.findAll().stream().map(this::toDto).toList();
	}

	@Override
	public List<PinDto> getPinsByCategory(String category) {
		return pinRepository.findByCategoryIgnoreCase(category).stream().map(this::toDto).toList();
	}

	@Override
	public PinDto getPin(Long id) {
		Pin pin = pinRepository.findById(id).orElseThrow(() -> new BusinessException("Pin not found"));
		return toDto(pin);
	}

	private PinDto toDto(Pin pin) {
	    PinDto dto = modelMapper.map(pin, PinDto.class);
	    dto.setOwnerUsername(pin.getOwner() != null ? pin.getOwner().getUsername() : null);

	    // NEW — include board info
	    if (pin.getBoard() != null) {
	        dto.setBoardId(pin.getBoard().getId());
	        dto.setBoardName(pin.getBoard().getName());
	    }

	    return dto;
	}

}
