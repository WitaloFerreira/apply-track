package com.witaloferreira.applytrack.entity;

import com.witaloferreira.applytrack.enums.ApplicationStatus;
import jakarta.persistence.*;
import org.hibernate.annotations.CreationTimestamp;

import java.time.LocalDateTime;
import java.util.Objects;

@Entity
@Table(name = "tb_history")
public class StatusHistory {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id")
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "job_id", nullable = false)
    private JobApplication jobApplication;

    @Enumerated(EnumType.STRING)
    private ApplicationStatus previousStatus;

    @Enumerated(EnumType.STRING)
    private ApplicationStatus nextStatus;

    @CreationTimestamp
    private LocalDateTime changedAt;

    private String notes;

    public StatusHistory() {
    }

    public StatusHistory(Long id, JobApplication jobApplication, ApplicationStatus previousStatus, ApplicationStatus nextStatus, LocalDateTime changedAt, String notes) {
        this.id = id;
        this.jobApplication = jobApplication;
        this.previousStatus = previousStatus;
        this.nextStatus = nextStatus;
        this.changedAt = changedAt;
        this.notes = notes;
    }

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public JobApplication getJobApplication() {
        return jobApplication;
    }

    public void setJobApplication(JobApplication jobApplication) {
        this.jobApplication = jobApplication;
    }

    public ApplicationStatus getPreviousStatus() {
        return previousStatus;
    }

    public void setPreviousStatus(ApplicationStatus previousStatus) {
        this.previousStatus = previousStatus;
    }

    public ApplicationStatus getNextStatus() {
        return nextStatus;
    }

    public void setNextStatus(ApplicationStatus nextStatus) {
        this.nextStatus = nextStatus;
    }

    public LocalDateTime getChangedAt() {
        return changedAt;
    }

    public void setChangedAt(LocalDateTime changedAt) {
        this.changedAt = changedAt;
    }

    public String getNotes() {
        return notes;
    }

    public void setNotes(String notes) {
        this.notes = notes;
    }

    @Override
    public boolean equals(Object o) {
        if (o == null || getClass() != o.getClass()) return false;
        StatusHistory that = (StatusHistory) o;
        return Objects.equals(id, that.id);
    }

    @Override
    public int hashCode() {
        return Objects.hashCode(id);
    }

    @Override
    public String toString() {
        return "StatusHistory{" +
                "id=" + id +
                ", previousStatus=" + previousStatus +
                ", nextStatus=" + nextStatus +
                ", changedAt=" + changedAt +
                ", notes='" + notes + '\'' +
                '}';
    }
}
