package com.sgdnexus.service;

import com.sgdnexus.domain.ServicePlan;
import com.sgdnexus.repository.ServicePlanRepository;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
public class ServicePlanService {
    private final ServicePlanRepository servicePlanRepository;

    public ServicePlanService(ServicePlanRepository servicePlanRepository) {
        this.servicePlanRepository = servicePlanRepository;
    }

    public List<ServicePlan> listAll() {
        return servicePlanRepository.findAll();
    }
}