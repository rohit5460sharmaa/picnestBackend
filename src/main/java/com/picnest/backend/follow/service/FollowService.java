package com.picnest.backend.follow.service;

import com.picnest.backend.follow.dto.UserSummaryDto;
import java.util.List;

public interface FollowService {

    void followUser(Long targetUserId);

    void unfollowUser(Long targetUserId);

    List<UserSummaryDto> getMyFollowers();

    List<UserSummaryDto> getMyFollowing();
}
