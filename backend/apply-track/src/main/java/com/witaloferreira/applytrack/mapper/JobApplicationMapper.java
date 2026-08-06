package com.witaloferreira.applytrack.mapper;

import com.witaloferreira.applytrack.dto.history.StatusHistoryResponse;
import com.witaloferreira.applytrack.dto.jobapplication.JobApplicationRequest;
import com.witaloferreira.applytrack.dto.jobapplication.JobApplicationResponse;
import com.witaloferreira.applytrack.entity.JobApplication;
import com.witaloferreira.applytrack.entity.StatusHistory;
import com.witaloferreira.applytrack.enums.ApplicationStatus;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

import java.time.LocalDateTime;
import java.time.temporal.ChronoUnit;
import java.util.List;

@Mapper(componentModel = "spring")
public interface JobApplicationMapper {

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "user", ignore = true)
    @Mapping(target = "status", ignore = true)
    @Mapping(target = "statusHistory", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    JobApplication toEntity(JobApplicationRequest jobApplicationRequest);

    @Mapping(target = "daysAgo", expression = "java(calculateDaysAgo(jobApplication))")
    @Mapping(target = "hasFollowUp", expression = "java(hasFollowUp(jobApplication))")
    JobApplicationResponse toResponse(JobApplication jobApplication);
    
    List<JobApplicationResponse> toResponseList(List<JobApplication> jobApplications);

    StatusHistoryResponse toHistoryResponse(StatusHistory statusHistory);

    List<StatusHistoryResponse> toHistoryResponseList(List<StatusHistory> histories);

    default long calculateDaysAgo(JobApplication jobApplication) {
        return ChronoUnit.DAYS.between(
                jobApplication.getCreatedAt(),
                LocalDateTime.now()
        );
    }

    default boolean hasFollowUp(JobApplication jobApplication) {
        return jobApplication.getStatus() == ApplicationStatus.APPLIED
                && calculateDaysAgo(jobApplication) >= 14;
    }
}
