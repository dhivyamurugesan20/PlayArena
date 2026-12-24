package com.playarena.controller;

import com.playarena.entity.Booking;
import com.playarena.entity.Complaint;
import com.playarena.entity.Ground;
import com.playarena.entity.User;
import com.playarena.repository.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminController {

    private final UserRepository userRepository;
    private final GroundRepository groundRepository;
    private final BookingRepository bookingRepository;
    private final TournamentRepository tournamentRepository;
    private final ComplaintRepository complaintRepository;

    public AdminController(
            UserRepository userRepository,
            GroundRepository groundRepository,
            BookingRepository bookingRepository,
            TournamentRepository tournamentRepository,
            ComplaintRepository complaintRepository
    ) {
        this.userRepository = userRepository;
        this.groundRepository = groundRepository;
        this.bookingRepository = bookingRepository;
        this.tournamentRepository = tournamentRepository;
        this.complaintRepository = complaintRepository;
    }

    @GetMapping("/overview")
    public Map<String, Object> overview() {
        return Map.of(
                "totalUsers", userRepository.count(),
                "totalGroundOwners", userRepository.findByRole("OWNER").size(),
                "totalGrounds", groundRepository.count(),
                "pendingApprovals", groundRepository.countByApprovalStatus("PENDING"),
                "totalBookings", bookingRepository.count(),
                "totalTournaments", tournamentRepository.count()
        );
    }

    @GetMapping("/users")
    public List<User> users(@RequestParam(required = false) String role) {
        List<User> list = (role != null && !role.isBlank())
                ? userRepository.findByRole(role.toUpperCase())
                : userRepository.findAll();
        list.forEach(u -> u.setPasswordHash(null));
        return list;
    }

    @PatchMapping("/users/{userId}/status")
    public User toggleUserStatus(@PathVariable String userId, @RequestBody Map<String, String> body) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new IllegalArgumentException("User not found."));
        user.setStatus(body.getOrDefault("status", user.getStatus()));
        User saved = userRepository.save(user);
        saved.setPasswordHash(null);
        return saved;
    }

    @PatchMapping("/grounds/{groundId}/approval")
    public Ground reviewGround(@PathVariable String groundId, @RequestBody Map<String, String> body) {
        Ground ground = groundRepository.findById(groundId)
                .orElseThrow(() -> new IllegalArgumentException("Ground not found."));
        String decision = body.getOrDefault("status", "APPROVED");
        ground.setApprovalStatus(decision);
        ground.setIsActive("APPROVED".equalsIgnoreCase(decision));
        return groundRepository.save(ground);
    }

    @GetMapping("/bookings")
    public List<Booking> bookings(@RequestParam(required = false) String status) {
        return bookingRepository.findAll().stream()
                .filter(b -> status == null || status.isBlank() || b.getStatus().equalsIgnoreCase(status))
                .toList();
    }

    @GetMapping("/complaints")
    public List<Complaint> complaints() {
        return complaintRepository.findAll();
    }

    @PatchMapping("/complaints/{id}")
    public Complaint updateComplaint(@PathVariable String id, @RequestBody Map<String, String> body) {
        Complaint complaint = complaintRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Complaint not found."));
        complaint.setStatus(body.getOrDefault("status", complaint.getStatus()));
        return complaintRepository.save(complaint);
    }
}
