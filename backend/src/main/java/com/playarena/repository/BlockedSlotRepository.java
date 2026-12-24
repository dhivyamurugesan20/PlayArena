package com.playarena.repository;

import com.playarena.entity.BlockedSlot;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;

public interface BlockedSlotRepository extends JpaRepository<BlockedSlot, Long> {
    List<BlockedSlot> findByGroundIdAndSlotDate(String groundId, LocalDate slotDate);
    void deleteByGroundIdAndSlotDateAndTimeSlot(String groundId, LocalDate slotDate, String timeSlot);
}
