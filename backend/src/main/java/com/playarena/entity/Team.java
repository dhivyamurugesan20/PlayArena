package com.playarena.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "teams")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Team {
    @Id
    private String id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String sport;

    @Column(nullable = false)
    private String city;

    @Column(name = "captain_id", nullable = false)
    private String captainId;

    @Column(name = "accent_color")
    private String accentColor;

    @Column(name = "max_members")
    private Integer maxMembers;

    @Column(name = "founded_year")
    private String foundedYear;

    @Column(columnDefinition = "TEXT")
    private String description;
}
