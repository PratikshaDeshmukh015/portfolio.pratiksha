package com.pratiksha.portfolio.repository;

import com.pratiksha.portfolio.entity.ContactMessage;
import org.springframework.data.jpa.repository.JpaRepository;

/**
 * Spring Data JPA repository for persisted contact messages.
 */
public interface ContactMessageRepository extends JpaRepository<ContactMessage, Long> {
}
