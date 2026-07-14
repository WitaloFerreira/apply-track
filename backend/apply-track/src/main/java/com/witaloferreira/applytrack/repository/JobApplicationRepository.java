package com.witaloferreira.applytrack.repository;

import com.witaloferreira.applytrack.entity.JobApplication;
import org.springframework.data.jpa.repository.JpaRepository;

public interface JobApplicationRepository extends JpaRepository<JobApplication, Long> {
}
