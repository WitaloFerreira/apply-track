package com.witaloferreira.applytrack.dto.user;

public record UserRequest(
        String username,
        String email,
        String password
) {
}
