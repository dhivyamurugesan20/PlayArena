package com.playarena.repository;

import com.playarena.entity.TournamentRegistration;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TournamentRegistrationRepository extends JpaRepository<TournamentRegistration, Long> {
    List<TournamentRegistration> findByTournamentId(String tournamentId);
    boolean existsByTournamentIdAndTeamNameIgnoreCase(String tournamentId, String teamName);
}
