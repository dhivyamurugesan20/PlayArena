package com.playarena.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Table(name = "bookings")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Booking {
    @Id
    private String id;

    @Column(name = "ground_id", nullable = false)
    private String groundId;

    @Column(name = "player_id", nullable = false)
    private String playerId;

    @Column(name = "booking_date", nullable = false)
    private LocalDate bookingDate;

    @Column(name = "time_slot", nullable = false)
    private String timeSlot;

    @Column(nullable = false)
    private Double amount;

    @Column(nullable = false)
    private String status; // PENDING, CONFIRMED, COMPLETED, CANCELLED, REJECTED

    private String notes;

    @Column(name = "created_at")
    private LocalDate createdAt;
}
