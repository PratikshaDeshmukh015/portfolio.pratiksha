package com.pratiksha.portfolio.dto;

import java.time.Instant;

/**
 * API response returned after persisting a contact message.
 */
public record ContactResponse(
        Long id,
        String message,
        boolean emailNotificationSent,
        Instant createdAt
) {
}
