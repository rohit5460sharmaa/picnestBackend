package com.picnest.backend.user.controller;

import com.picnest.backend.user.dto.UserDto;
import com.picnest.backend.user.service.UserService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/users")
@CrossOrigin
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/me")
    public UserDto me() {
        return userService.getCurrentUserProfile();
    }

    @GetMapping("/{username}")
    public UserDto getByUsername(@PathVariable String username) {
        return userService.getUserProfile(username);
    }
}
