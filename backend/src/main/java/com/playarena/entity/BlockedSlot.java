package com.playarena.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Table(name = "blocked_slots")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class BlockedSlot {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "ground_id", nullable = false)
    private String groundId;

    @Column(name = "slot_date", nullable = false)
    private LocalDate slotDate;

    @Column(name = "time_slot", nullable = false)
    private String timeSlot;

    private String reason;
}
