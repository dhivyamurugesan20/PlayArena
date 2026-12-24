package com.playarena.controller;

import com.playarena.entity.Tournament;
import com.playarena.entity.TournamentMatch;
import com.playarena.entity.TournamentRegistration;
import com.playarena.repository.TournamentMatchRepository;
import com.playarena.repository.TournamentRegistrationRepository;
import com.playarena.repository.TournamentRepository;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/tournaments")
public class TournamentController {

    private final TournamentRepository tournamentRepository;
    private final TournamentRegistrationRepository registrationRepository;
    private final TournamentMatchRepository matchRepository;

    public TournamentController(
            TournamentRepository tournamentRepository,
            TournamentRegistrationRepository registrationRepository,
            TournamentMatchRepository matchRepository
    ) {
        this.tournamentRepository = tournamentRepository;
        this.registrationRepository = registrationRepository;
        this.matchRepository = matchRepository;
    }

    private Map<String, Object> toDetail(Tournament t) {
        List<TournamentMatch> matches = matchRepository.findByTournamentId(t.getId());
        List<String> registeredNames = registrationRepository.findByTournamentId(t.getId()).stream()
                .map(TournamentRegistration::getTeamName).toList();
        return Map.ofEntries(
                Map.entry("id", t.getId()),
                Map.entry("name", t.getName()),
                Map.entry("sport", t.getSport()),
                Map.entry("city", t.getCity()),
                Map.entry("venueName", t.getVenueName()),
                Map.entry("date", t.getEventDate().toString()),
                Map.entry("registrationDeadline", t.getRegistrationDeadline().toString()),
                Map.entry("maxTeams", t.getMaxTeams()),
                Map.entry("registeredTeams", t.getRegisteredTeams()),
                Map.entry("entryFee", t.getEntryFee()),
                Map.entry("prizePool", t.getPrizePool()),
                Map.entry("status", t.getStatus()),
                Map.entry("description", t.getDescription() == null ? "" : t.getDescription()),
                Map.entry("schedule", matches),
                Map.entry("registeredTeamNames", registeredNames)
        );
    }

    @GetMapping
    public List<Map<String, Object>> list(@RequestParam(required = false) String sport) {
        List<Tournament> list = (sport != null && !sport.isBlank())
                ? tournamentRepository.findBySportIgnoreCase(sport)
                : tournamentRepository.findAll();
        return list.stream().map(this::toDetail).toList();
    }

    @GetMapping("/{id}")
    public Map<String, Object> getById(@PathVariable String id) {
        Tournament t = tournamentRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Tournament not found."));
        return toDetail(t);
    }

    @PostMapping("/{id}/register")
    @Transactional
    public Map<String, Object> registerTeam(@PathVariable String id, @RequestBody Map<String, String> body) {
        Tournament tournament = tournamentRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Tournament not found."));
        String teamName = body.getOrDefault("teamName", "Registered Squad").trim();
        if (registrationRepository.existsByTournamentIdAndTeamNameIgnoreCase(id, teamName)) {
            throw new IllegalArgumentException("Team is already registered in this tournament.");
        }
        registrationRepository.save(TournamentRegistration.builder()
                .tournamentId(id)
                .teamId(body.get("teamId"))
                .teamName(teamName)
                .build());
        int next = Math.min(tournament.getMaxTeams(), tournament.getRegisteredTeams() + 1);
        tournament.setRegisteredTeams(next);
        if (next >= tournament.getMaxTeams()) {
            tournament.setStatus("CLOSED");
        }
        return toDetail(tournamentRepository.save(tournament));
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public Map<String, Object> create(@RequestBody Tournament tournament) {
        tournament.setId("trn-" + UUID.randomUUID().toString().substring(0, 8));
        if (tournament.getRegisteredTeams() == null) tournament.setRegisteredTeams(0);
        if (tournament.getStatus() == null) tournament.setStatus("OPEN");
        return toDetail(tournamentRepository.save(tournament));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public Map<String, Object> update(@PathVariable String id, @RequestBody Tournament updates) {
        Tournament existing = tournamentRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Tournament not found."));
        if (updates.getName() != null) existing.setName(updates.getName());
        if (updates.getStatus() != null) existing.setStatus(updates.getStatus());
        if (updates.getMaxTeams() != null) existing.setMaxTeams(updates.getMaxTeams());
        return toDetail(tournamentRepository.save(existing));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public Map<String, String> remove(@PathVariable String id) {
        tournamentRepository.deleteById(id);
        return Map.of("message", "Tournament deleted.");
    }
}
