package com.picnest.backend.search;

import com.picnest.backend.pin.dto.PinDto;
import com.picnest.backend.pin.entity.Pin;
import com.picnest.backend.pin.repository.PinRepository;
import org.modelmapper.ModelMapper;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/search")
@CrossOrigin
public class SearchController {

    private final PinRepository pinRepository;
    private final ModelMapper modelMapper;

    public SearchController(PinRepository pinRepository, ModelMapper modelMapper) {
        this.pinRepository = pinRepository;
        this.modelMapper = modelMapper;
    }

    @GetMapping
    public List<PinDto> search(@RequestParam("q") String query) {
        List<Pin> pins = pinRepository
                .findByTitleContainingIgnoreCaseOrDescriptionContainingIgnoreCase(query, query);
        return pins.stream()
                .map(p -> modelMapper.map(p, PinDto.class))
                .toList();
    }
}
