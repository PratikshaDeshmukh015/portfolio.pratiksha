package com.pratiksha.portfolio.service;

import com.pratiksha.portfolio.dto.ContactRequest;
import com.pratiksha.portfolio.dto.ContactResponse;
import com.pratiksha.portfolio.entity.ContactMessage;
import com.pratiksha.portfolio.repository.ContactMessageRepository;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Handles validation-cleared contact submissions, MySQL persistence, and notifications.
 */
@Service
public class ContactService {

    private final ContactMessageRepository repository;
    private final EmailNotificationService emailNotificationService;

    public ContactService(
            ContactMessageRepository repository,
            EmailNotificationService emailNotificationService) {
        this.repository = repository;
        this.emailNotificationService = emailNotificationService;
    }

    @Transactional
    public ContactResponse submitMessage(ContactRequest request) {
        ContactMessage entity = new ContactMessage();
        entity.setFullName(request.fullName().trim());
        entity.setEmail(request.email().trim());
        entity.setSubject(request.subject().trim());
        entity.setMessage(request.message().trim());
        entity.setEmailSent(false);

        ContactMessage saved = repository.save(entity);
        boolean sent = emailNotificationService.sendNotification(saved);
        if (sent) {
            saved.setEmailSent(true);
            saved = repository.save(saved);
        }

        return new ContactResponse(
                saved.getId(),
                "Thank you, " + saved.getFullName() + "! Your message has been received.",
                saved.isEmailSent(),
                saved.getCreatedAt()
        );
    }
}
