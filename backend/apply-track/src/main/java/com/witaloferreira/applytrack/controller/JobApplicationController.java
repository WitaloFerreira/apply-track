package com.witaloferreira.applytrack.controller;

import com.witaloferreira.applytrack.dto.history.StatusHistoryResponse;
import com.witaloferreira.applytrack.dto.jobapplication.JobApplicationRequest;
import com.witaloferreira.applytrack.dto.jobapplication.JobApplicationResponse;
import com.witaloferreira.applytrack.dto.jobapplication.UpdateStatusRequest;
import com.witaloferreira.applytrack.service.JobApplicationService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/applications")
public class JobApplicationController {
    private final JobApplicationService jobApplicationService;

    public JobApplicationController(JobApplicationService jobApplicationService) {
        this.jobApplicationService = jobApplicationService;
    }

    @GetMapping("/{applicationId}")
    public ResponseEntity<JobApplicationResponse> findById(@PathVariable Long applicationId, Authentication authentication) {
        Long userId = Long.parseLong(authentication.getName());
        return ResponseEntity.ok(jobApplicationService.findById(applicationId, userId));
    }

    @GetMapping()
    public ResponseEntity<List<JobApplicationResponse>> findAllByUserId(Authentication authentication) {
        Long userId = Long.parseLong(authentication.getName());
        return ResponseEntity.ok(jobApplicationService.findAllByUser(userId));
    }

    @PostMapping
    public ResponseEntity<JobApplicationResponse> create(@Valid @RequestBody JobApplicationRequest request, Authentication authentication) {
        Long userId = Long.parseLong(authentication.getName());
        JobApplicationResponse obj = jobApplicationService.create(request, userId);
        URI uri = ServletUriComponentsBuilder.fromCurrentRequest().path("/{applicationId}").buildAndExpand(obj.id()).toUri();
        return ResponseEntity.created(uri).body(obj);
    }

    @PatchMapping("/{applicationId}/status")
    public ResponseEntity<JobApplicationResponse> updateStatus(@Valid @RequestBody UpdateStatusRequest request, @PathVariable Long applicationId, Authentication authentication) {
        Long userId = Long.parseLong(authentication.getName());
        return ResponseEntity.ok(jobApplicationService.update(applicationId, request, userId));
    }

    @GetMapping("/{applicationId}/status")
    public ResponseEntity<List<StatusHistoryResponse>> findStatusHistory(@PathVariable Long applicationId, Authentication authentication) {
        Long userId = Long.parseLong(authentication.getName());
        return ResponseEntity.ok(jobApplicationService.getHistory(applicationId, userId));
    }

    @DeleteMapping("/{applicationId}")
    public ResponseEntity<Void> delete(@PathVariable Long applicationId, Authentication authentication) {
        Long userId = Long.parseLong(authentication.getName());
        jobApplicationService.delete(applicationId, userId);
        return ResponseEntity.noContent().build();
    }

    @PatchMapping("/{applicationId}/advance")
    public ResponseEntity<JobApplicationResponse> advanceStatus(@PathVariable Long applicationId, @RequestBody(required = false) UpdateStatusRequest request, Authentication authentication) {
        Long userId = Long.parseLong(authentication.getName());
        String notes = request != null ? request.notes() :  null;
        return ResponseEntity.ok(jobApplicationService.advanceStatus(applicationId, userId, notes));
    }

    @PatchMapping("/{applicationId}/reject")
    public ResponseEntity<JobApplicationResponse> rejectStatus(@PathVariable Long applicationId, @RequestBody(required = false) UpdateStatusRequest request, Authentication authentication) {
        Long userId = Long.parseLong(authentication.getName());
        String notes = request != null ? request.notes() :  null;
        return ResponseEntity.ok(jobApplicationService.reject(applicationId, userId, notes));
    }

    @PatchMapping("/{applicationId}")
    public ResponseEntity<JobApplicationResponse> edit(@PathVariable Long applicationId, @Valid @RequestBody JobApplicationRequest request, Authentication authentication) {
        Long userId = Long.parseLong(authentication.getName());
        return ResponseEntity.ok(jobApplicationService.edit(applicationId, request, userId));
    }
}
