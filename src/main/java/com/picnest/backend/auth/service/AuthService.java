package com.picnest.backend.auth.service;

import com.picnest.backend.auth.dto.AuthResponse;
import com.picnest.backend.auth.dto.LoginRequest;
import com.picnest.backend.auth.dto.RegisterRequest;

public interface AuthService {
    void register(RegisterRequest request);
    AuthResponse login(LoginRequest request);
}
