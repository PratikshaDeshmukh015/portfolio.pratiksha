package com.pratiksha.portfolio.dto;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

/**
 * Validated request payload for contact form submissions.
 */
public record ContactRequest(
        @NotBlank(message = "Full name is required.")
        @Size(min = 2, max = 100, message = "Full name must be between 2 and 100 characters.")
        String fullName,

        @NotBlank(message = "Email address is required.")
        @Email(message = "Please provide a valid email address.")
        @Size(max = 150, message = "Email address must not exceed 150 characters.")
        String email,

        @NotBlank(message = "Subject is required.")
        @Size(min = 3, max = 180, message = "Subject must be between 3 and 180 characters.")
        String subject,

        @NotBlank(message = "Message is required.")
        @Size(min = 10, max = 3000, message = "Message must be between 10 and 3000 characters.")
        String message
) {
}
