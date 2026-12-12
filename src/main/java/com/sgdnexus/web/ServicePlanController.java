package com.sgdnexus.web;

import com.sgdnexus.domain.ServicePlan;
import com.sgdnexus.service.ServicePlanService;
import java.util.List;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/plans")
@CrossOrigin(origins = "http://localhost:5174")
public class ServicePlanController {
    private final ServicePlanService servicePlanService;

    public ServicePlanController(ServicePlanService servicePlanService) {
        this.servicePlanService = servicePlanService;
    }

    @GetMapping
    public List<ServicePlan> list() {
        return servicePlanService.listAll();
    }
}