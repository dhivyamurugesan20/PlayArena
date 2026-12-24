package com.playarena.controller;

import com.playarena.entity.BlockedSlot;
import com.playarena.entity.Ground;
import com.playarena.repository.BlockedSlotRepository;
import com.playarena.repository.BookingRepository;
import com.playarena.repository.GroundRepository;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.ArrayList;
import java.util.LinkedHashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.UUID;

@RestController
@RequestMapping("/api/grounds")
public class GroundController {

    private final GroundRepository groundRepository;
    private final BookingRepository bookingRepository;
    private final BlockedSlotRepository blockedSlotRepository;

    public GroundController(
            GroundRepository groundRepository,
            BookingRepository bookingRepository,
            BlockedSlotRepository blockedSlotRepository
    ) {
        this.groundRepository = groundRepository;
        this.bookingRepository = bookingRepository;
        this.blockedSlotRepository = blockedSlotRepository;
    }

    @GetMapping
    public List<Ground> list(
            @RequestParam(required = false) String sport,
            @RequestParam(required = false) String city,
            @RequestParam(required = false) Double maxPrice,
            @RequestParam(required = false) Double minRating,
            @RequestParam(required = false) String search
    ) {
        return groundRepository.findByApprovalStatusAndIsActiveTrue("APPROVED").stream()
                .filter(g -> sport == null || sport.isBlank() || g.getSport().equalsIgnoreCase(sport))
                .filter(g -> city == null || city.isBlank() || g.getCity().toLowerCase().contains(city.toLowerCase()))
                .filter(g -> maxPrice == null || g.getPricePerHour() <= maxPrice)
                .filter(g -> minRating == null || (g.getRating() != null && g.getRating() >= minRating))
                .filter(g -> search == null || search.isBlank() ||
                        (g.getName() + " " + g.getAddress() + " " + g.getCity()).toLowerCase().contains(search.toLowerCase()))
                .toList();
    }

    @GetMapping("/{id}")
    public Ground getById(@PathVariable String id) {
        return groundRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Ground not found."));
    }

    @GetMapping("/{id}/availability")
    public Map<String, Object> availability(
            @PathVariable String id,
            @RequestParam String date
    ) {
        LocalDate target = LocalDate.parse(date);
        Set<String> unavailable = new LinkedHashSet<>();
        bookingRepository.findByGroundIdAndBookingDate(id, target).stream()
                .filter(b -> !"CANCELLED".equals(b.getStatus()) && !"REJECTED".equals(b.getStatus()))
                .forEach(b -> unavailable.add(b.getTimeSlot()));
        blockedSlotRepository.findByGroundIdAndSlotDate(id, target)
                .forEach(s -> unavailable.add(s.getTimeSlot()));
        return Map.of("groundId", id, "date", date, "bookedSlots", new ArrayList<>(unavailable));
    }

    @PostMapping("/{id}/availability/block")
    @PreAuthorize("hasAnyRole('OWNER', 'ADMIN')")
    @Transactional
    public Map<String, Object> toggleBlockSlot(
            @PathVariable String id,
            @RequestBody Map<String, String> body
    ) {
        LocalDate target = LocalDate.parse(body.get("date"));
        String slot = body.get("timeSlot");
        boolean alreadyBlocked = blockedSlotRepository.findByGroundIdAndSlotDate(id, target).stream()
                .anyMatch(s -> s.getTimeSlot().equals(slot));
        if (alreadyBlocked) {
            blockedSlotRepository.deleteByGroundIdAndSlotDateAndTimeSlot(id, target, slot);
            return Map.of("groundId", id, "date", body.get("date"), "timeSlot", slot, "blocked", false);
        }
        blockedSlotRepository.save(BlockedSlot.builder()
                .groundId(id)
                .slotDate(target)
                .timeSlot(slot)
                .reason(body.getOrDefault("reason", "Maintenance"))
                .build());
        return Map.of("groundId", id, "date", body.get("date"), "timeSlot", slot, "blocked", true);
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('OWNER', 'ADMIN')")
    public Ground create(@RequestBody Ground ground, Authentication auth) {
        ground.setId("grd-" + UUID.randomUUID().toString().substring(0, 8));
        ground.setOwnerId(auth.getName());
        ground.setApprovalStatus("PENDING");
        ground.setIsActive(false);
        if (ground.getRating() == null) ground.setRating(4.5);
        if (ground.getReviewCount() == null) ground.setReviewCount(0);
        return groundRepository.save(ground);
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('OWNER', 'ADMIN')")
    public Ground update(@PathVariable String id, @RequestBody Ground updates, Authentication auth) {
        Ground existing = groundRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Ground not found."));
        boolean isAdmin = auth.getAuthorities().stream().anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"));
        if (!isAdmin && !existing.getOwnerId().equals(auth.getName())) {
            throw new SecurityException("Not authorized to edit this ground.");
        }
        if (updates.getName() != null) existing.setName(updates.getName());
        if (updates.getDescription() != null) existing.setDescription(updates.getDescription());
        if (updates.getPricePerHour() != null) existing.setPricePerHour(updates.getPricePerHour());
        if (updates.getOpeningTime() != null) existing.setOpeningTime(updates.getOpeningTime());
        if (updates.getClosingTime() != null) existing.setClosingTime(updates.getClosingTime());
        if (updates.getFacilities() != null) existing.setFacilities(updates.getFacilities());
        return groundRepository.save(existing);
    }

    @PatchMapping("/{id}/status")
    @PreAuthorize("hasAnyRole('OWNER', 'ADMIN')")
    public Ground toggleStatus(
            @PathVariable String id,
            @RequestBody Map<String, Boolean> body,
            Authentication auth
    ) {
        Ground existing = groundRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Ground not found."));
        boolean isAdmin = auth.getAuthorities().stream().anyMatch(a -> a.getAuthority().equals("ROLE_ADMIN"));
        if (!isAdmin && !existing.getOwnerId().equals(auth.getName())) {
            throw new SecurityException("Not authorized to update this ground.");
        }
        existing.setIsActive(Boolean.TRUE.equals(body.get("isActive")));
        return groundRepository.save(existing);
    }
}
