package com.witaloferreira.applytrack.repository;

import com.witaloferreira.applytrack.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

public interface UserRepository extends JpaRepository<User, Long> {
    Boolean existsByEmailEquals(String email);
}
