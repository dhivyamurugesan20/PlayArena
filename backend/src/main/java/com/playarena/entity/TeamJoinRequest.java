package com.playarena.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Table(name = "team_join_requests")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class TeamJoinRequest {
    @Id
    private String id;

    @Column(name = "team_id", nullable = false)
    private String teamId;

    @Column(name = "requester_id")
    private String requesterId;

    @Column(name = "requester_name", nullable = false)
    private String requesterName;

    @Column(name = "position_label")
    private String positionLabel;

    @Column(nullable = false)
    private String status; // PENDING, APPROVED, REJECTED

    @Column(name = "requested_at")
    private LocalDate requestedAt;
}
