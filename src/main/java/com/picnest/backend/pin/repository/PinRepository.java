package com.picnest.backend.pin.repository;

import com.picnest.backend.pin.entity.Pin;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PinRepository extends JpaRepository<Pin, Long> {
    List<Pin> findByCategoryIgnoreCase(String category);
    List<Pin> findByTitleContainingIgnoreCaseOrDescriptionContainingIgnoreCase(String title, String description);
}
