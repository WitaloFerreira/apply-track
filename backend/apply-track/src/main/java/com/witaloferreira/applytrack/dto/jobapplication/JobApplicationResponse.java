package com.witaloferreira.applytrack.dto.jobapplication;

import com.witaloferreira.applytrack.enums.ApplicationStatus;

import java.time.LocalDate;
import java.time.LocalDateTime;

public record JobApplicationResponse(
        Long id,
        String companyName,
        String jobTitle,
        String jobURL,
        ApplicationStatus status,
        LocalDate applyDate,
        LocalDateTime createdAt,
        Long daysAgo,
        Boolean hasFollowUp
) {
}
