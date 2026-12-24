package com.playarena.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "tournament_registrations")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class TournamentRegistration {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "tournament_id", nullable = false)
    private String tournamentId;

    @Column(name = "team_id")
    private String teamId;

    @Column(name = "team_name", nullable = false)
    private String teamName;
}
