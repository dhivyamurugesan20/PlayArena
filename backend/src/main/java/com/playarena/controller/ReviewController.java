package com.playarena.controller;

import com.playarena.entity.Review;
import com.playarena.repository.ReviewRepository;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api")
public class ReviewController {

    private final ReviewRepository reviewRepository;

    public ReviewController(ReviewRepository reviewRepository) {
        this.reviewRepository = reviewRepository;
    }

    @GetMapping("/grounds/{groundId}/reviews")
    public List<Review> byGround(@PathVariable String groundId) {
        return reviewRepository.findByGroundIdOrderByReviewDateDesc(groundId);
    }

    @GetMapping("/reviews")
    public List<Review> listAll() {
        return reviewRepository.findAll();
    }

    @PostMapping("/reviews")
    public Review create(@RequestBody Review review, Authentication auth) {
        review.setId("rev-" + UUID.randomUUID().toString().substring(0, 8));
        review.setAuthorId(auth.getName());
        review.setReviewDate(LocalDate.now());
        return reviewRepository.save(review);
    }

    @DeleteMapping("/reviews/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public Map<String, String> remove(@PathVariable String id) {
        reviewRepository.deleteById(id);
        return Map.of("message", "Review deleted.");
    }
}
