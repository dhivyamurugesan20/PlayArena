package com.playarena.repository;

import com.playarena.entity.Tournament;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TournamentRepository extends JpaRepository<Tournament, String> {
    List<Tournament> findBySportIgnoreCase(String sport);
}
