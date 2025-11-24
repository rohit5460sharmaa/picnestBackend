package com.picnest.backend.pin.service;

import com.picnest.backend.pin.dto.CreatePinRequest;
import com.picnest.backend.pin.dto.PinDto;

import java.util.List;

public interface PinService {
    PinDto createPin(CreatePinRequest request);
    List<PinDto> getAllPins();
    List<PinDto> getPinsByCategory(String category);
    PinDto getPin(Long id);
}
