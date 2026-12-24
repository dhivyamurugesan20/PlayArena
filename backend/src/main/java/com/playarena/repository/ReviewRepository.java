package com.playarena.repository;

import com.playarena.entity.Review;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ReviewRepository extends JpaRepository<Review, String> {
    List<Review> findByGroundIdOrderByReviewDateDesc(String groundId);
}
