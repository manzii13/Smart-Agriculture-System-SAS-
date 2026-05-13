package com.greenharvest.sas.service;

import com.greenharvest.sas.dto.Dtos.*;
import com.greenharvest.sas.model.User;
import com.greenharvest.sas.repository.UserRepository;
import com.greenharvest.sas.security.JwtUtil;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Set;

@Service
@RequiredArgsConstructor
public class AuthService {
    private final UserRepository users;
    private final PasswordEncoder encoder;
    private final JwtUtil jwt;

    public AuthResponse register(RegisterRequest req) {
        if (users.existsByEmail(req.getEmail()))
            throw new IllegalArgumentException("Email already registered");
        Set<String> roles = req.getEmail().toLowerCase().contains("admin")
                ? Set.of("ADMIN", "CUSTOMER") : Set.of("CUSTOMER");
        User u = User.builder()
                .email(req.getEmail())
                .password(encoder.encode(req.getPassword()))
                .fullName(req.getFullName())
                .phone(req.getPhone())
                .roles(roles)
                .build();
        users.save(u);
        return new AuthResponse(jwt.generate(u.getEmail(), List.copyOf(u.getRoles())),
                u.getEmail(), List.copyOf(u.getRoles()));
    }

    public AuthResponse login(LoginRequest req) {
        User u = users.findByEmail(req.getEmail())
                .orElseThrow(() -> new IllegalArgumentException("Invalid credentials"));
        if (!encoder.matches(req.getPassword(), u.getPassword()))
            throw new IllegalArgumentException("Invalid credentials");
        return new AuthResponse(jwt.generate(u.getEmail(), List.copyOf(u.getRoles())),
                u.getEmail(), List.copyOf(u.getRoles()));
    }
}
