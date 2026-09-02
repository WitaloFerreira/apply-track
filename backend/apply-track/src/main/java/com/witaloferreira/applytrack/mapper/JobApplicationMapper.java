package com.witaloferreira.applytrack.mapper;

import com.witaloferreira.applytrack.dto.history.StatusHistoryResponse;
import com.witaloferreira.applytrack.dto.jobapplication.JobApplicationRequest;
import com.witaloferreira.applytrack.dto.jobapplication.JobApplicationResponse;
import com.witaloferreira.applytrack.entity.JobApplication;
import com.witaloferreira.applytrack.entity.StatusHistory;
import com.witaloferreira.applytrack.enums.ApplicationStatus;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.Comparator;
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

    @Mapping(target = "id",  ignore = true)
    @Mapping(target = "user",  ignore = true)
    @Mapping(target = "status",  ignore = true)
    @Mapping(target = "statusHistory",  ignore = true)
    @Mapping(target = "createdAt",  ignore = true)
    @Mapping(target = "updatedAt",  ignore = true)
    void updateEntity(JobApplicationRequest request, @MappingTarget JobApplication jobApplication);


    // agora usa o histórico de status pra verificar a quantos dias a vaga tá naquele status
    default long calculateDaysAgo(JobApplication jobApplication) {
       return jobApplication.getStatusHistory().stream()
               .max(Comparator.comparing(StatusHistory::getChangedAt))
               .map(history -> ChronoUnit.DAYS.between(
                 history.getChangedAt().toLocalDate(), LocalDate.now()
               )).orElse(ChronoUnit.DAYS.between(
                       jobApplication.getApplyDate(), LocalDate.now()
               ));
    }

    default boolean hasFollowUp(JobApplication jobApplication) {
        return jobApplication.getStatus() == ApplicationStatus.APPLIED
                && calculateDaysAgo(jobApplication) >= 14;
    }
}
