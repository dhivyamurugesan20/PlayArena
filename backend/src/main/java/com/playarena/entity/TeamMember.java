package com.playarena.entity;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "team_members")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class TeamMember {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "team_id", nullable = false)
    private String teamId;

    @Column(name = "user_id")
    private String userId;

    @Column(name = "member_name", nullable = false)
    private String memberName;

    @Column(name = "role_label", nullable = false)
    private String roleLabel;

    private String phone;
}
