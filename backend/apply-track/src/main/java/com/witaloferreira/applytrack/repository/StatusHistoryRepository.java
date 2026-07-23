package com.witaloferreira.applytrack.repository;

import com.witaloferreira.applytrack.entity.StatusHistory;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StatusHistoryRepository extends JpaRepository<StatusHistory, Long> {
}
