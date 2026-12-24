package com.playarena.controller;

import com.playarena.entity.Booking;
import com.playarena.entity.Ground;
import com.playarena.repository.BookingRepository;
import com.playarena.repository.GroundRepository;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/bookings")
public class BookingController {

    private final BookingRepository bookingRepository;
    private final GroundRepository groundRepository;

    public BookingController(BookingRepository bookingRepository, GroundRepository groundRepository) {
        this.bookingRepository = bookingRepository;
        this.groundRepository = groundRepository;
    }

    public record CreateBookingRequest(String groundId, String date, String timeSlot, String notes) {}

    @PostMapping
    public Booking create(@RequestBody CreateBookingRequest req, Authentication auth) {
        Ground ground = groundRepository.findById(req.groundId())
                .orElseThrow(() -> new IllegalArgumentException("Ground not found."));
        LocalDate bookingDate = LocalDate.parse(req.date());
        boolean slotTaken = bookingRepository.findByGroundIdAndBookingDate(req.groundId(), bookingDate).stream()
                .anyMatch(b -> b.getTimeSlot().equals(req.timeSlot())
                        && !"CANCELLED".equals(b.getStatus())
                        && !"REJECTED".equals(b.getStatus()));
        if (slotTaken) {
            throw new IllegalArgumentException("Selected time slot is already booked.");
        }
        Booking booking = Booking.builder()
                .id("BKG-" + UUID.randomUUID().toString().substring(0, 6).toUpperCase())
                .groundId(ground.getId())
                .playerId(auth.getName())
                .bookingDate(bookingDate)
                .timeSlot(req.timeSlot())
                .amount(ground.getPricePerHour())
                .status("PENDING")
                .notes(req.notes())
                .createdAt(LocalDate.now())
                .build();
        return bookingRepository.save(booking);
    }

    @GetMapping("/my")
    public List<Booking> myBookings(Authentication auth) {
        return bookingRepository.findByPlayerIdOrderByCreatedAtDesc(auth.getName());
    }

    @GetMapping("/owner")
    @PreAuthorize("hasAnyRole('OWNER', 'ADMIN')")
    public List<Booking> ownerBookings(Authentication auth) {
        List<String> groundIds = groundRepository.findByOwnerId(auth.getName()).stream()
                .map(Ground::getId).toList();
        if (groundIds.isEmpty()) return List.of();
        return bookingRepository.findByGroundIdInOrderByCreatedAtDesc(groundIds);
    }

    @PatchMapping("/{id}/status")
    @PreAuthorize("hasAnyRole('OWNER', 'ADMIN')")
    public Booking updateStatus(
            @PathVariable String id,
            @RequestBody Map<String, String> body
    ) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Booking not found."));
        booking.setStatus(body.getOrDefault("status", booking.getStatus()));
        return bookingRepository.save(booking);
    }

    @PatchMapping("/{id}/cancel")
    public Booking cancel(@PathVariable String id, Authentication auth) {
        Booking booking = bookingRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Booking not found."));
        if (!booking.getPlayerId().equals(auth.getName())) {
            throw new SecurityException("Not authorized to cancel this booking.");
        }
        booking.setStatus("CANCELLED");
        return bookingRepository.save(booking);
    }
}
