package com.playarena.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Table(name = "complaints")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Complaint {
    @Id
    private String id;

    @Column(name = "ground_id")
    private String groundId;

    @Column(name = "ground_name", nullable = false)
    private String groundName;

    @Column(name = "submitted_by_id")
    private String submittedById;

    @Column(name = "submitted_by_name", nullable = false)
    private String submittedByName;

    @Column(nullable = false)
    private String subject;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String details;

    @Column(nullable = false)
    private String status; // OPEN, IN_PROGRESS, RESOLVED

    @Column(name = "submitted_date")
    private LocalDate submittedDate;
}
