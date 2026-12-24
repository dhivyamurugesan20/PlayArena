package com.playarena.repository;

import com.playarena.entity.Ground;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface GroundRepository extends JpaRepository<Ground, String> {
    List<Ground> findByOwnerId(String ownerId);
    List<Ground> findByApprovalStatusAndIsActiveTrue(String approvalStatus);
    long countByApprovalStatus(String approvalStatus);
}
