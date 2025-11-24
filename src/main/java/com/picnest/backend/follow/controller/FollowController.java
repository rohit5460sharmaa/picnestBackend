package com.picnest.backend.follow.controller;

import com.picnest.backend.follow.dto.UserSummaryDto;
import com.picnest.backend.follow.service.FollowService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/follow")
@RequiredArgsConstructor
@CrossOrigin
public class FollowController {

    private final FollowService followService;

    @PostMapping("/{userId}")
    public ResponseEntity<Void> followUser(@PathVariable Long userId) {
        followService.followUser(userId);
        return ResponseEntity.ok().build();
    }

    @DeleteMapping("/{userId}")
    public ResponseEntity<Void> unfollowUser(@PathVariable Long userId) {
        followService.unfollowUser(userId);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/followers")
    public ResponseEntity<List<UserSummaryDto>> myFollowers() {
        return ResponseEntity.ok(followService.getMyFollowers());
    }

    @GetMapping("/following")
    public ResponseEntity<List<UserSummaryDto>> myFollowing() {
        return ResponseEntity.ok(followService.getMyFollowing());
    }
}
