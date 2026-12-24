package com.playarena.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "tournament_matches")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class TournamentMatch {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "tournament_id", nullable = false)
    private String tournamentId;

    @Column(name = "round_name", nullable = false)
    private String roundName;

    @Column(name = "match_title", nullable = false)
    private String matchTitle;

    @Column(name = "schedule_label", nullable = false)
    private String scheduleLabel;

    @Column(name = "score_label", nullable = false)
    private String scoreLabel;
}
