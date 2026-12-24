package com.playarena.config;

import com.playarena.entity.Ground;
import com.playarena.entity.Tournament;
import com.playarena.entity.User;
import com.playarena.repository.GroundRepository;
import com.playarena.repository.TournamentRepository;
import com.playarena.repository.UserRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;
import java.util.List;

@Component
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final GroundRepository groundRepository;
    private final TournamentRepository tournamentRepository;
    private final PasswordEncoder passwordEncoder;
    private final boolean seedEnabled;

    public DataInitializer(
            UserRepository userRepository,
            GroundRepository groundRepository,
            TournamentRepository tournamentRepository,
            PasswordEncoder passwordEncoder,
            @Value("${app.seed.enabled:true}") boolean seedEnabled
    ) {
        this.userRepository = userRepository;
        this.groundRepository = groundRepository;
        this.tournamentRepository = tournamentRepository;
        this.passwordEncoder = passwordEncoder;
        this.seedEnabled = seedEnabled;
    }

    @Override
    public void run(String... args) {
        if (!seedEnabled || userRepository.count() > 0) {
            return;
        }
        String hash = passwordEncoder.encode("Password@123");

        userRepository.saveAll(List.of(
                User.builder().id("usr-101").name("Karthik Subramanian").email("player@playarena.in")
                        .phone("+91 98401 44210").passwordHash(hash).role("PLAYER").city("Chennai")
                        .status("ACTIVE").joinedAt(LocalDate.of(2026, 1, 14)).build(),
                User.builder().id("usr-201").name("Arvind Rajagopal").email("owner@playarena.in")
                        .phone("+91 98840 77219").passwordHash(hash).role("OWNER").city("Chennai")
                        .status("ACTIVE").joinedAt(LocalDate.of(2025, 11, 8)).build(),
                User.builder().id("usr-301").name("Nandini Venkatesh").email("admin@playarena.in")
                        .phone("+91 90031 81004").passwordHash(hash).role("ADMIN").city("Bengaluru")
                        .status("ACTIVE").joinedAt(LocalDate.of(2025, 8, 1)).build()
        ));

        groundRepository.saveAll(List.of(
                Ground.builder().id("grd-01").ownerId("usr-201").name("Marina Turf Arena")
                        .sport("Football").city("Chennai").state("Tamil Nadu")
                        .address("42 East Coast Road, Thiruvanmiyur").pincode("600041")
                        .pricePerHour(1800.0).rating(4.9).reviewCount(128)
                        .openingTime("06:00").closingTime("23:00")
                        .surface("FIFA Pro 50mm Synthetic Turf").sizeLabel("7-a-side / 5-a-side split")
                        .description("Floodlit coastal football complex featuring dual FIFA-grade synthetic pitches.")
                        .approvalStatus("APPROVED").isActive(true).featured(true)
                        .facilities(List.of("Floodlights", "Parking", "Changing Rooms", "Drinking Water", "Washrooms"))
                        .build(),
                Ground.builder().id("grd-03").ownerId("usr-201").name("Oakwood Badminton Hall")
                        .sport("Badminton").city("Chennai").state("Tamil Nadu")
                        .address("88 Velachery Bypass Road").pincode("600042")
                        .pricePerHour(650.0).rating(4.9).reviewCount(162)
                        .openingTime("05:30").closingTime("22:30")
                        .surface("BWF Matte Green Synthetic Mat").sizeLabel("6 Indoor Courts")
                        .description("Acoustic-panelled six-court indoor hall with glare-free LED lighting.")
                        .approvalStatus("APPROVED").isActive(true).featured(true)
                        .facilities(List.of("Air Conditioned", "Changing Rooms", "Equipment Rental", "Parking"))
                        .build()
        ));

        tournamentRepository.save(
                Tournament.builder().id("trn-01").name("Coastal Floodlight 7s Cup")
                        .sport("Football").city("Chennai").venueName("Marina Turf Arena")
                        .eventDate(LocalDate.of(2027, 1, 18)).registrationDeadline(LocalDate.of(2027, 1, 10))
                        .maxTeams(16).registeredTeams(11).entryFee(4500.0).prizePool(60000.0)
                        .status("OPEN").description("Two-day floodlit knockout and group-stage football championship.")
                        .build()
        );
    }
}
