package com.sgdnexus.service;

import com.sgdnexus.domain.Consultation;
import com.sgdnexus.repository.ConsultationRepository;
import org.springframework.stereotype.Service;

@Service
public class ConsultationService {
    private final ConsultationRepository consultationRepository;

    public ConsultationService(ConsultationRepository consultationRepository) {
        this.consultationRepository = consultationRepository;
    }

    public Consultation save(Consultation consultation) {
        consultation.setId(null);
        return consultationRepository.save(consultation);
    }
}