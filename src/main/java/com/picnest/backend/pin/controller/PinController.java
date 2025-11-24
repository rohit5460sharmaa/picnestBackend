package com.picnest.backend.pin.controller;

import com.picnest.backend.pin.dto.CreatePinRequest;
import com.picnest.backend.pin.dto.PinDto;
import com.picnest.backend.pin.service.PinService;
import jakarta.validation.Valid;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/pins")
@CrossOrigin
public class PinController {

	 private static final Logger logger = LoggerFactory.getLogger(PinService.class);
    private final PinService pinService;

    public PinController(PinService pinService) {
        this.pinService = pinService;
    }

    @GetMapping
    public List<PinDto> all() {
        return pinService.getAllPins();
    }

    @GetMapping("/category/{category}")
    public List<PinDto> byCategory(@PathVariable String category) {
        return pinService.getPinsByCategory(category);
    }

    @GetMapping("/{id}")
    public PinDto get(@PathVariable Long id) {
        return pinService.getPin(id);
    }

    @PostMapping
    public PinDto create(@Valid @RequestBody CreatePinRequest request) {
    	logger.info("inside the api");
        return pinService.createPin(request);
    }
}
