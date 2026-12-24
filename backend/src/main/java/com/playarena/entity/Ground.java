package com.playarena.entity;

import jakarta.persistence.*;
import lombok.*;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "grounds")
@Getter @Setter @NoArgsConstructor @AllArgsConstructor @Builder
public class Ground {
    @Id
    private String id;

    @Column(name = "owner_id", nullable = false)
    private String ownerId;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String sport;

    @Column(nullable = false)
    private String city;

    @Column(nullable = false)
    private String state;

    @Column(nullable = false)
    private String address;

    @Column(nullable = false)
    private String pincode;

    @Column(name = "price_per_hour", nullable = false)
    private Double pricePerHour;

    private Double rating;

    @Column(name = "review_count")
    private Integer reviewCount;

    @Column(name = "opening_time")
    private String openingTime;

    @Column(name = "closing_time")
    private String closingTime;

    private String surface;

    @Column(name = "size_label")
    private String sizeLabel;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "approval_status", nullable = false)
    private String approvalStatus; // PENDING, APPROVED, REJECTED

    @Column(name = "is_active", nullable = false)
    private Boolean isActive;

    private Boolean featured;

    @ElementCollection
    @CollectionTable(name = "ground_images", joinColumns = @JoinColumn(name = "ground_id"))
    @Column(name = "image_url")
    @Builder.Default
    private List<String> images = new ArrayList<>();

    @ElementCollection
    @CollectionTable(name = "ground_facilities", joinColumns = @JoinColumn(name = "ground_id"))
    @Column(name = "facility_name")
    @Builder.Default
    private List<String> facilities = new ArrayList<>();
}
