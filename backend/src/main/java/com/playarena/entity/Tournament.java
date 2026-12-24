package com.playarena.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Table(name = "tournaments")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Tournament {
    @Id
    private String id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String sport;

    @Column(nullable = false)
    private String city;

    @Column(name = "venue_name", nullable = false)
    private String venueName;

    @Column(name = "event_date", nullable = false)
    private LocalDate eventDate;

    @Column(name = "registration_deadline", nullable = false)
    private LocalDate registrationDeadline;

    @Column(name = "max_teams")
    private Integer maxTeams;

    @Column(name = "registered_teams")
    private Integer registeredTeams;

    @Column(name = "entry_fee")
    private Double entryFee;

    @Column(name = "prize_pool")
    private Double prizePool;

    @Column(nullable = false)
    private String status; // OPEN, CLOSED, COMPLETED

    @Column(name = "image_url")
    private String imageUrl;

    @Column(columnDefinition = "TEXT")
    private String description;
}
