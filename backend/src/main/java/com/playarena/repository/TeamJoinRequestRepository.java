package com.playarena.repository;

import com.playarena.entity.TeamJoinRequest;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TeamJoinRequestRepository extends JpaRepository<TeamJoinRequest, String> {
    List<TeamJoinRequest> findByTeamIdAndStatus(String teamId, String status);
}
