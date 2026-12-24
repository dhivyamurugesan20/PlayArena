package com.playarena.repository;

import com.playarena.entity.TournamentMatch;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TournamentMatchRepository extends JpaRepository<TournamentMatch, Long> {
    List<TournamentMatch> findByTournamentId(String tournamentId);
}
