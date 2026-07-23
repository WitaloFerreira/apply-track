package com.witaloferreira.applytrack.dto.jobapplication;

import com.witaloferreira.applytrack.enums.ApplicationStatus;
import jakarta.validation.constraints.NotNull;

public record UpdateStatusRequest(
        @NotNull(message = "Status is required")
        ApplicationStatus status,
        String notes
) {
}
