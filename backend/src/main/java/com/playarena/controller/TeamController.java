package com.playarena.controller;

import com.playarena.entity.Team;
import com.playarena.entity.TeamJoinRequest;
import com.playarena.entity.TeamMember;
import com.playarena.entity.User;
import com.playarena.repository.TeamJoinRequestRepository;
import com.playarena.repository.TeamMemberRepository;
import com.playarena.repository.TeamRepository;
import com.playarena.repository.UserRepository;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/teams")
public class TeamController {

    private final TeamRepository teamRepository;
    private final TeamMemberRepository memberRepository;
    private final TeamJoinRequestRepository requestRepository;
    private final UserRepository userRepository;

    public TeamController(
            TeamRepository teamRepository,
            TeamMemberRepository memberRepository,
            TeamJoinRequestRepository requestRepository,
            UserRepository userRepository
    ) {
        this.teamRepository = teamRepository;
        this.memberRepository = memberRepository;
        this.requestRepository = requestRepository;
        this.userRepository = userRepository;
    }

    private Map<String, Object> toDetail(Team team) {
        List<TeamMember> members = memberRepository.findByTeamId(team.getId());
        List<TeamJoinRequest> requests = requestRepository.findByTeamIdAndStatus(team.getId(), "PENDING");
        return Map.of(
                "id", team.getId(),
                "name", team.getName(),
                "sport", team.getSport(),
                "city", team.getCity(),
                "captainId", team.getCaptainId(),
                "accentColor", team.getAccentColor() == null ? "#123D2A" : team.getAccentColor(),
                "maxMembers", team.getMaxMembers() == null ? 12 : team.getMaxMembers(),
                "description", team.getDescription() == null ? "" : team.getDescription(),
                "members", members,
                "joinRequests", requests
        );
    }

    @GetMapping
    public List<Map<String, Object>> list() {
        return teamRepository.findAll().stream().map(this::toDetail).toList();
    }

    @GetMapping("/{id}")
    public Map<String, Object> getById(@PathVariable String id) {
        Team team = teamRepository.findById(id)
                .orElseThrow(() -> new IllegalArgumentException("Team not found."));
        return toDetail(team);
    }

    @PostMapping
    @Transactional
    public Map<String, Object> create(@RequestBody Team team, Authentication auth) {
        User captain = userRepository.findById(auth.getName())
                .orElseThrow(() -> new IllegalArgumentException("User not found."));
        team.setId("tm-" + UUID.randomUUID().toString().substring(0, 8));
        team.setCaptainId(captain.getId());
        if (team.getAccentColor() == null) team.setAccentColor("#123D2A");
        if (team.getMaxMembers() == null) team.setMaxMembers(12);
        if (team.getFoundedYear() == null) team.setFoundedYear(String.valueOf(LocalDate.now().getYear()));
        Team saved = teamRepository.save(team);
        memberRepository.save(TeamMember.builder()
                .teamId(saved.getId())
                .userId(captain.getId())
                .memberName(captain.getName())
                .roleLabel("Captain")
                .phone(captain.getPhone())
                .build());
        return toDetail(saved);
    }

    @PostMapping("/{id}/join")
    public TeamJoinRequest join(@PathVariable String id, Authentication auth) {
        teamRepository.findById(id).orElseThrow(() -> new IllegalArgumentException("Team not found."));
        User player = userRepository.findById(auth.getName())
                .orElseThrow(() -> new IllegalArgumentException("User not found."));
        TeamJoinRequest req = TeamJoinRequest.builder()
                .id("req-" + UUID.randomUUID().toString().substring(0, 8))
                .teamId(id)
                .requesterId(player.getId())
                .requesterName(player.getName())
                .positionLabel("All-Rounder")
                .status("PENDING")
                .requestedAt(LocalDate.now())
                .build();
        return requestRepository.save(req);
    }

    @PatchMapping("/{id}/requests/{requestId}")
    @Transactional
    public Map<String, Object> respond(
            @PathVariable String id,
            @PathVariable String requestId,
            @RequestBody Map<String, String> body
    ) {
        TeamJoinRequest req = requestRepository.findById(requestId)
                .orElseThrow(() -> new IllegalArgumentException("Join request not found."));
        if (!req.getTeamId().equals(id)) {
            throw new IllegalArgumentException("Request does not belong to this team.");
        }
        String action = body.getOrDefault("action", "REJECT").toUpperCase();
        req.setStatus("APPROVE".equals(action) ? "APPROVED" : "REJECTED");
        requestRepository.save(req);
        if ("APPROVED".equals(req.getStatus())) {
            memberRepository.save(TeamMember.builder()
                    .teamId(id)
                    .userId(req.getRequesterId())
                    .memberName(req.getRequesterName())
                    .roleLabel(req.getPositionLabel() == null ? "Player" : req.getPositionLabel())
                    .phone("Verified member")
                    .build());
        }
        return toDetail(teamRepository.findById(id).orElseThrow());
    }

    @PostMapping("/{id}/invite")
    public TeamMember invite(@PathVariable String id, @RequestBody Map<String, String> body) {
        teamRepository.findById(id).orElseThrow(() -> new IllegalArgumentException("Team not found."));
        String name = body.getOrDefault("name", "").trim();
        if (name.isBlank()) throw new IllegalArgumentException("Player name is required.");
        return memberRepository.save(TeamMember.builder()
                .teamId(id)
                .memberName(name)
                .roleLabel(body.getOrDefault("role", "Player"))
                .phone(body.getOrDefault("phone", "Invited"))
                .build());
    }

    @PostMapping("/{id}/leave")
    @Transactional
    public Map<String, String> leave(@PathVariable String id, Authentication auth) {
        memberRepository.deleteByTeamIdAndUserId(id, auth.getName());
        return Map.of("message", "Left team " + id);
    }
}
