package com.pratiksha.portfolio.controller;

import com.pratiksha.portfolio.dto.ContactRequest;
import com.pratiksha.portfolio.dto.ContactResponse;
import com.pratiksha.portfolio.service.ContactService;
import jakarta.validation.Valid;
import java.time.Instant;
import java.util.Map;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

/**
 * REST endpoints for portfolio health checks and contact form submissions.
 */
@RestController
public class ContactController {

    private final ContactService contactService;

    public ContactController(ContactService contactService) {
        this.contactService = contactService;
    }

    @GetMapping("/")
    public Map<String, Object> root() {
        return Map.of(
                "status", "UP",
                "service", "portfolio-contact-api",
                "healthEndpoint", "/api/health",
                "contactEndpoint", "/api/contact"
        );
    }

    @GetMapping("/api/health")
    public Map<String, Object> health() {
        return Map.of(
                "status", "UP",
                "service", "portfolio-contact-api",
                "timestamp", Instant.now().toString()
        );
    }

    @PostMapping("/api/contact")
    public ResponseEntity<ContactResponse> submitContact(@Valid @RequestBody ContactRequest request) {
        ContactResponse response = contactService.submitMessage(request);
        return ResponseEntity.status(HttpStatus.CREATED).body(response);
    }
}
