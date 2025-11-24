package com.picnest.backend.auth.service;

import com.picnest.backend.auth.dto.AuthResponse;
import com.picnest.backend.auth.dto.LoginRequest;
import com.picnest.backend.auth.dto.RegisterRequest;
import com.picnest.backend.config.JwtTokenProvider;
import com.picnest.backend.exception.BusinessException;
import com.picnest.backend.user.entity.Role;
import com.picnest.backend.user.entity.User;
import com.picnest.backend.user.repository.UserRepository;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.Set;

@Service
public class AuthServiceImpl implements AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtTokenProvider jwtTokenProvider;
    private final AuthenticationManager authenticationManager;

    public AuthServiceImpl(UserRepository userRepository,
                           PasswordEncoder passwordEncoder,
                           JwtTokenProvider jwtTokenProvider,
                           AuthenticationManager authenticationManager) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtTokenProvider = jwtTokenProvider;
        this.authenticationManager = authenticationManager;
    }

    @Override
    public void register(RegisterRequest request) {
        // Trim inputs to avoid trailing spaces issues
        String email = request.getEmail().trim();
        String username = request.getUsername().trim();

        System.out.println("Register attempt with email = '" + email + "', username = '" + username + "'");

        if (userRepository.existsByEmail(email)) {
            System.out.println("existsByEmail returned TRUE for: " + email);
            throw new BusinessException("Email already in use");
        }
        if (userRepository.existsByUsername(username)) {
            System.out.println("existsByUsername returned TRUE for: " + username);
            throw new BusinessException("Username already taken");
        }

        User user = User.builder()
                .email(email)
                .username(username)
                .fullName(request.getFullName())
                .password(passwordEncoder.encode(request.getPassword()))
                .roles(Set.of(Role.USER))
                .build();

        userRepository.save(user);
        System.out.println("User saved successfully with id = " + user.getId());
    }


    @Override
    public AuthResponse login(LoginRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getUsernameOrEmail(),
                        request.getPassword()
                )
        );
        String token = jwtTokenProvider.createToken(request.getUsernameOrEmail());
        return new AuthResponse(token);
    }
}
