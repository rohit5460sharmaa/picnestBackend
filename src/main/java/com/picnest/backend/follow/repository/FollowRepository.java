package com.picnest.backend.follow.repository;

import com.picnest.backend.follow.entity.Follow;
import com.picnest.backend.user.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface FollowRepository extends JpaRepository<Follow, Long> {

    List<Follow> findByFollower(User follower);   // who I follow

    List<Follow> findByFollowing(User following); // my followers

    boolean existsByFollowerAndFollowing(User follower, User following);

    Optional<Follow> findByFollowerAndFollowing(User follower, User following);
}
