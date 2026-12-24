package com.playarena.repository;

import com.playarena.entity.TeamMember;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TeamMemberRepository extends JpaRepository<TeamMember, Long> {
    List<TeamMember> findByTeamId(String teamId);
    void deleteByTeamIdAndUserId(String teamId, String userId);
}
