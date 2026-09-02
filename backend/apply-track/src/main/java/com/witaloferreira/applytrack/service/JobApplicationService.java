package com.witaloferreira.applytrack.service;

import com.witaloferreira.applytrack.dto.history.StatusHistoryResponse;
import com.witaloferreira.applytrack.dto.jobapplication.JobApplicationRequest;
import com.witaloferreira.applytrack.dto.jobapplication.JobApplicationResponse;
import com.witaloferreira.applytrack.dto.jobapplication.UpdateStatusRequest;
import com.witaloferreira.applytrack.entity.JobApplication;
import com.witaloferreira.applytrack.entity.StatusHistory;
import com.witaloferreira.applytrack.enums.ApplicationStatus;
import com.witaloferreira.applytrack.exception.ResourceNotFoundException;
import com.witaloferreira.applytrack.exception.UnauthorizedAccessException;
import com.witaloferreira.applytrack.mapper.JobApplicationMapper;
import com.witaloferreira.applytrack.repository.JobApplicationRepository;
import com.witaloferreira.applytrack.repository.StatusHistoryRepository;
import com.witaloferreira.applytrack.repository.UserRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class JobApplicationService {
    private final JobApplicationRepository jobApplicationRepository;
    private final UserRepository userRepository;
    private final StatusHistoryRepository statusHistoryRepository;
    private final JobApplicationMapper jobApplicationMapper;

    public JobApplicationService(JobApplicationRepository jobApplicationRepository, JobApplicationMapper jobApplicationMapper, StatusHistoryRepository statusHistoryRepository, UserRepository userRepository) {
        this.jobApplicationRepository = jobApplicationRepository;
        this.userRepository = userRepository;
        this.statusHistoryRepository = statusHistoryRepository;
        this.jobApplicationMapper = jobApplicationMapper;
    }

    private JobApplication getApplicationOrThrow(Long id) {
        return jobApplicationRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("Job Application With " + id + " Not Found"));
    }

    private void validateUserOwnsApplication(Long userId, JobApplication app) {
        if(!app.getUser().getId().equals(userId)) {
            throw new UnauthorizedAccessException("User not authorized to acess this application");
        }
    }

    // auxiliar para criar um historico quando usar o advance ou reject
    private void saveStatusHistory(JobApplication app, ApplicationStatus previous, ApplicationStatus next, String notes) {
        StatusHistory history = new StatusHistory();
        history.setJobApplication(app);
        history.setPreviousStatus(previous);
        history.setNextStatus(next);
        history.setNotes(notes);
        statusHistoryRepository.save(history);
    }

    public JobApplicationResponse findById(Long id, Long userId) {
        JobApplication obj = getApplicationOrThrow(id);
        validateUserOwnsApplication(userId, obj);
        return jobApplicationMapper.toResponse(obj);
    }

    public List<JobApplicationResponse> findAllByUser(Long userId) {
        List<JobApplication> objList = jobApplicationRepository.findAllByUserId(userId);
        return jobApplicationMapper.toResponseList(objList);
    }

    public JobApplicationResponse create(JobApplicationRequest request, Long userId) {
        JobApplication obj = jobApplicationMapper.toEntity(request);
        obj.setUser(userRepository.findById(userId).orElseThrow(() -> new ResourceNotFoundException("User with id " + userId + " not found")));
        obj.setStatus(ApplicationStatus.APPLIED);
        JobApplication savedObj = jobApplicationRepository.save(obj);
        return jobApplicationMapper.toResponse(savedObj);
    }

    public JobApplicationResponse update(Long applicationId, UpdateStatusRequest request, Long userId) {
        JobApplication obj = getApplicationOrThrow(applicationId);
        validateUserOwnsApplication(userId, obj);
        saveStatusHistory(obj, obj.getStatus(), request.status(), request.notes());
        obj.setStatus(request.status());
        JobApplication updatedObj = jobApplicationRepository.save(obj);
        return jobApplicationMapper.toResponse(updatedObj);
    }

    public JobApplicationResponse advanceStatus(Long applicationId, Long userId, String notes) {
        JobApplication obj = getApplicationOrThrow(applicationId);
        validateUserOwnsApplication(userId, obj);
        ApplicationStatus previous = obj.getStatus();

        switch (obj.getStatus()) {
            case APPLIED -> obj.setStatus(ApplicationStatus.INTERVIEW);
            case INTERVIEW -> obj.setStatus(ApplicationStatus.TECHNICAL_TEST);
            case TECHNICAL_TEST -> obj.setStatus(ApplicationStatus.OFFER);
        }
        saveStatusHistory(obj, previous, obj.getStatus(), notes);
        JobApplication updatedObj = jobApplicationRepository.save(obj);
        return jobApplicationMapper.toResponse(updatedObj);
    }

    public JobApplicationResponse reject(Long applicationId, Long userId, String notes) {
        JobApplication obj = getApplicationOrThrow(applicationId);
        validateUserOwnsApplication(userId, obj);
        ApplicationStatus previous = obj.getStatus();
        obj.setStatus(ApplicationStatus.REJECTED);
        saveStatusHistory(obj, previous, ApplicationStatus.REJECTED, notes);
        JobApplication updatedObj = jobApplicationRepository.save(obj);
        return jobApplicationMapper.toResponse(updatedObj);
    }

    public JobApplicationResponse edit(Long applicationId, JobApplicationRequest request, Long userId) {
        JobApplication obj = getApplicationOrThrow(applicationId);
        validateUserOwnsApplication(userId, obj);
        jobApplicationMapper.updateEntity(request, obj);
        JobApplication updatedObj = jobApplicationRepository.save(obj);
        return jobApplicationMapper.toResponse(updatedObj);
    }

    public void delete(Long applicationId, Long userId) {
        JobApplication obj = getApplicationOrThrow(applicationId);
        validateUserOwnsApplication(userId, obj);
        jobApplicationRepository.deleteById(applicationId);
    }

    public List<StatusHistoryResponse> getHistory(Long applicationId, Long userId) {
        JobApplication obj = getApplicationOrThrow(applicationId);
        validateUserOwnsApplication(userId, obj);
        List<StatusHistory> history = obj.getStatusHistory();
        return jobApplicationMapper.toHistoryResponseList(history);
    }
}
