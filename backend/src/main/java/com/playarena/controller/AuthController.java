package com.playarena.controller;

import com.playarena.entity.User;
import com.playarena.repository.UserRepository;
import com.playarena.security.JwtService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api")
public class AuthController {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;

    public AuthController(
            UserRepository userRepository,
            PasswordEncoder passwordEncoder,
            JwtService jwtService
    ) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
        this.jwtService = jwtService;
    }

    public record LoginRequest(@Email @NotBlank String email, @NotBlank String password) {}
    public record RegisterRequest(
            @NotBlank String name,
            @Email @NotBlank String email,
            @NotBlank String phone,
            @Size(min = 8) String password,
            String role
    ) {}
    public record PasswordChangeRequest(@NotBlank String currentPassword, @Size(min = 8) String newPassword) {}
    public record ProfileUpdateRequest(String name, String phone, String city, String bio) {}

    private Map<String, Object> safeUser(User user) {
        return Map.of(
                "id", user.getId(),
                "name", user.getName(),
                "email", user.getEmail(),
                "phone", user.getPhone(),
                "role", user.getRole(),
                "city", user.getCity() == null ? "" : user.getCity(),
                "bio", user.getBio() == null ? "" : user.getBio(),
                "status", user.getStatus(),
                "joinedAt", user.getJoinedAt() == null ? "" : user.getJoinedAt().toString()
        );
    }

    @PostMapping("/auth/login")
    public Map<String, Object> login(@Valid @RequestBody LoginRequest request) {
        User user = userRepository.findByEmailIgnoreCase(request.email())
                .orElseThrow(() -> new IllegalArgumentException("Invalid email or password."));
        if (!passwordEncoder.matches(request.password(), user.getPasswordHash())) {
            throw new IllegalArgumentException("Invalid email or password.");
        }
        String token = jwtService.generateToken(user.getId(), user.getEmail(), user.getRole());
        return Map.of("token", token, "user", safeUser(user));
    }

    @PostMapping("/auth/register")
    public Map<String, Object> register(@Valid @RequestBody RegisterRequest request) {
        if ("ADMIN".equalsIgnoreCase(request.role())) {
            throw new SecurityException("Administrator accounts cannot be registered publicly.");
        }
        if (userRepository.findByEmailIgnoreCase(request.email()).isPresent()) {
            throw new IllegalArgumentException("An account with this email already exists.");
        }
        String role = "OWNER".equalsIgnoreCase(request.role()) ? "OWNER" : "PLAYER";
        User user = User.builder()
                .id("usr-" + UUID.randomUUID().toString().substring(0, 8))
                .name(request.name().trim())
                .email(request.email().trim().toLowerCase())
                .phone(request.phone().trim())
                .passwordHash(passwordEncoder.encode(request.password()))
                .role(role)
                .city("Chennai")
                .status("ACTIVE")
                .joinedAt(LocalDate.now())
                .build();
        userRepository.save(user);
        String token = jwtService.generateToken(user.getId(), user.getEmail(), user.getRole());
        return Map.of("token", token, "user", safeUser(user));
    }

    @GetMapping("/auth/me")
    public Map<String, Object> me(Authentication auth) {
        User user = userRepository.findById(auth.getName())
                .orElseThrow(() -> new IllegalArgumentException("User not found."));
        return safeUser(user);
    }

    @PostMapping("/auth/forgot-password")
    public Map<String, String> forgotPassword(@RequestBody Map<String, String> body) {
        return Map.of("message", "If an account exists for that email, a reset link has been queued.");
    }

    @PutMapping("/auth/change-password")
    public Map<String, String> changePassword(
            Authentication auth,
            @Valid @RequestBody PasswordChangeRequest request
    ) {
        User user = userRepository.findById(auth.getName())
                .orElseThrow(() -> new IllegalArgumentException("User not found."));
        if (!passwordEncoder.matches(request.currentPassword(), user.getPasswordHash())) {
            throw new IllegalArgumentException("Current password is incorrect.");
        }
        user.setPasswordHash(passwordEncoder.encode(request.newPassword()));
        userRepository.save(user);
        return Map.of("message", "Password updated.");
    }

    @PutMapping("/users/me")
    public Map<String, Object> updateProfile(
            Authentication auth,
            @RequestBody ProfileUpdateRequest request
    ) {
        User user = userRepository.findById(auth.getName())
                .orElseThrow(() -> new IllegalArgumentException("User not found."));
        if (request.name() != null && !request.name().isBlank()) user.setName(request.name().trim());
        if (request.phone() != null) user.setPhone(request.phone().trim());
        if (request.city() != null) user.setCity(request.city().trim());
        if (request.bio() != null) user.setBio(request.bio().trim());
        userRepository.save(user);
        return safeUser(user);
    }
}
