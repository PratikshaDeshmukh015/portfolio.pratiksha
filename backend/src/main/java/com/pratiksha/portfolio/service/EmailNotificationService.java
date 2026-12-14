package com.pratiksha.portfolio.service;

import com.pratiksha.portfolio.entity.ContactMessage;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.beans.factory.ObjectProvider;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.MailException;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

/**
 * Sends optional SMTP email notifications when a new contact message arrives.
 */
@Service
public class EmailNotificationService {

    private static final Logger log = LoggerFactory.getLogger(EmailNotificationService.class);

    private final ObjectProvider<JavaMailSender> mailSenderProvider;
    private final boolean mailEnabled;
    private final String recipientAddress;
    private final String fromAddress;

    public EmailNotificationService(
            ObjectProvider<JavaMailSender> mailSenderProvider,
            @Value("${app.mail.enabled:false}") boolean mailEnabled,
            @Value("${app.mail.to:}") String recipientAddress,
            @Value("${app.mail.from:${spring.mail.username:}}") String fromAddress) {
        this.mailSenderProvider = mailSenderProvider;
        this.mailEnabled = mailEnabled;
        this.recipientAddress = recipientAddress;
        this.fromAddress = fromAddress;
    }

    public boolean sendNotification(ContactMessage savedMessage) {
        if (!mailEnabled || recipientAddress == null || recipientAddress.isBlank()) {
            log.info("Email notification skipped (MAIL_ENABLED={}, MAIL_TO configured={}).",
                    mailEnabled, recipientAddress != null && !recipientAddress.isBlank());
            return false;
        }

        JavaMailSender mailSender = mailSenderProvider.getIfAvailable();
        if (mailSender == null) {
            log.warn("JavaMailSender bean unavailable; skipping email notification.");
            return false;
        }

        try {
            SimpleMailMessage mail = new SimpleMailMessage();
            if (fromAddress != null && !fromAddress.isBlank()) {
                mail.setFrom(fromAddress.trim());
            }
            mail.setTo(recipientAddress.trim());
            mail.setReplyTo(savedMessage.getEmail());
            mail.setSubject("[Portfolio Contact] " + savedMessage.getSubject());
            mail.setText("""
                    New message received from your portfolio contact form:

                    Name: %s
                    Email: %s
                    Subject: %s

                    Message:
                    %s
                    """.formatted(
                    savedMessage.getFullName(),
                    savedMessage.getEmail(),
                    savedMessage.getSubject(),
                    savedMessage.getMessage()
            ));
            mailSender.send(mail);
            return true;
        } catch (MailException ex) {
            log.error("Failed to send email notification for contact message {}: {}",
                    savedMessage.getId(), ex.getMessage());
            return false;
        }
    }
}
