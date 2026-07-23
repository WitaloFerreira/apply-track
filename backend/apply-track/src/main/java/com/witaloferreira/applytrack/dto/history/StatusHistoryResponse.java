package com.witaloferreira.applytrack.dto.history;

import com.witaloferreira.applytrack.enums.ApplicationStatus;

import java.time.LocalDateTime;

public record StatusHistoryResponse(
        Long id,
        ApplicationStatus previousStatus,
        ApplicationStatus nextStatus,
        LocalDateTime changedAt,
        String notes
) {
}
