package com.playarena.repository;

import com.playarena.entity.Booking;
import org.springframework.data.jpa.repository.JpaRepository;
import java.time.LocalDate;
import java.util.List;

public interface BookingRepository extends JpaRepository<Booking, String> {
    List<Booking> findByPlayerIdOrderByCreatedAtDesc(String playerId);
    List<Booking> findByGroundIdAndBookingDate(String groundId, LocalDate bookingDate);
    List<Booking> findByGroundIdInOrderByCreatedAtDesc(List<String> groundIds);
}
