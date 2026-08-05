package com.witaloferreira.applytrack.mapper;

import com.witaloferreira.applytrack.dto.history.StatusHistoryResponse;
import com.witaloferreira.applytrack.dto.jobapplication.JobApplicationRequest;
import com.witaloferreira.applytrack.dto.jobapplication.JobApplicationResponse;
import com.witaloferreira.applytrack.entity.JobApplication;
import com.witaloferreira.applytrack.entity.StatusHistory;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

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

    @Mapping(target = "daysAgo", expression = "java(ChronoUnit.DAYS.between(entity.getCreatedAt(), LocalDateTime.now()))")
    @Mapping(target = "hasFollowUp", expression = "java(entity.getStatus() == ApplicationStatus.APPLIED && ChronoUnit.DAYS.between(entity.getCreatedAt(), LocalDateTime.now()) >= 14)")
    JobApplicationResponse toResponse(JobApplication jobApplication);
    
    List<JobApplicationResponse> toResponseList(List<JobApplication> jobApplications);

    StatusHistoryResponse toHistoryResponse(StatusHistory statusHistory);

    List<StatusHistoryResponse> toHistoryResponseList(List<StatusHistory> histories);
}
