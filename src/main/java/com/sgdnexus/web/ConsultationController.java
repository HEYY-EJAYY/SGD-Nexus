package com.sgdnexus.web;

import com.sgdnexus.domain.Consultation;
import com.sgdnexus.service.ConsultationService;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/consultations")
@CrossOrigin(origins = "http://localhost:5174")
public class ConsultationController {
    private final ConsultationService consultationService;

    public ConsultationController(ConsultationService consultationService) {
        this.consultationService = consultationService;
    }

    @PostMapping
    public Consultation create(@RequestBody Consultation consultation) {
        return consultationService.save(consultation);
    }
}