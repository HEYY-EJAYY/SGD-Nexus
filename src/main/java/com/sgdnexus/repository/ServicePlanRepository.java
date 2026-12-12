package com.sgdnexus.repository;

import com.sgdnexus.domain.ServicePlan;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ServicePlanRepository extends JpaRepository<ServicePlan, Long> {
}