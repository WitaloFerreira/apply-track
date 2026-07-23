package com.witaloferreira.applytrack.dto.jobapplication;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDateTime;

public record JobApplicationRequest(
        @NotBlank(message = "Company name is required")
        String companyName,
        @NotBlank(message = "Job title is required")
        String jobTitle,
        String jobURL,
        @NotNull(message = "Apply date is required")
        LocalDateTime applyDate
) {
}
