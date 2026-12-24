package com.playarena.entity;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;

@Entity
@Table(name = "users")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class User {
    @Id
    private String id;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false, unique = true)
    private String email;

    @Column(nullable = false)
    private String phone;

    @Column(name = "password_hash", nullable = false)
    private String passwordHash;

    @Column(nullable = false)
    private String role; // PLAYER, OWNER, ADMIN

    private String city;

    @Column(columnDefinition = "TEXT")
    private String bio;

    @Column(nullable = false)
    private String status; // ACTIVE, INACTIVE

    @Column(name = "joined_at")
    private LocalDate joinedAt;
}
