package com.pratiksha.portfolio;

import static org.assertj.core.api.Assertions.assertThat;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.header;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import com.pratiksha.portfolio.repository.ContactMessageRepository;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.AutoConfigureMockMvc;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.http.MediaType;
import org.springframework.test.context.ActiveProfiles;
import org.springframework.test.web.servlet.MockMvc;

@SpringBootTest
@AutoConfigureMockMvc
@ActiveProfiles("test")
class ContactControllerIntegrationTest {

    @Autowired
    private MockMvc mockMvc;

    @Autowired
    private ContactMessageRepository repository;

    @BeforeEach
    void setUp() {
        repository.deleteAll();
    }

    @Test
    void rootEndpointReturnsUp() throws Exception {
        mockMvc.perform(get("/"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("UP"));
    }

    @Test
    void healthEndpointReturnsUp() throws Exception {
        mockMvc.perform(get("/api/health"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("UP"));
    }

    @Test
    void submitValidContactPersistsMessageAndReturnsCreated() throws Exception {
        String payload = """
                {
                  "fullName": "Aarav Sharma",
                  "email": "aarav@example.com",
                  "subject": "Java Backend Opportunity",
                  "message": "Hi Pratiksha, we would like to schedule an interview next week."
                }
                """;

        mockMvc.perform(post("/api/contact")
                        .header("Origin", "http://127.0.0.1:5500")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isCreated())
                .andExpect(header().string("Access-Control-Allow-Origin", "http://127.0.0.1:5500"))
                .andExpect(jsonPath("$.id").isNumber())
                .andExpect(jsonPath("$.message").value("Thank you, Aarav Sharma! Your message has been received."))
                .andExpect(jsonPath("$.emailNotificationSent").value(false));

        assertThat(repository.count()).isEqualTo(1);
    }

    @Test
    void submitContactAllowsFileOriginNullCors() throws Exception {
        String payload = """
                {
                  "fullName": "Pratiksha Test",
                  "email": "pratiksha@example.com",
                  "subject": "CORS Check",
                  "message": "Testing contact submission from a locally opened HTML file."
                }
                """;

        mockMvc.perform(post("/api/contact")
                        .header("Origin", "null")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(payload))
                .andExpect(status().isCreated())
                .andExpect(header().string("Access-Control-Allow-Origin", "null"));

        assertThat(repository.count()).isEqualTo(1);
    }

    @Test
    void submitInvalidContactReturnsValidationFieldErrors() throws Exception {
        String invalidPayload = """
                {
                  "fullName": "",
                  "email": "not-an-email",
                  "subject": "Hi",
                  "message": "Short"
                }
                """;

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(invalidPayload))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error").value("Validation Failed"))
                .andExpect(jsonPath("$.fieldErrors.fullName").exists())
                .andExpect(jsonPath("$.fieldErrors.email").exists())
                .andExpect(jsonPath("$.fieldErrors.subject").exists())
                .andExpect(jsonPath("$.fieldErrors.message").exists());

        assertThat(repository.count()).isZero();
    }

    @Test
    void submitMalformedJsonReturnsBadRequest() throws Exception {
        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{invalid-json"))
                .andExpect(status().isBadRequest())
                .andExpect(jsonPath("$.error").value("Invalid Request Body"));
    }

    @Test
    void wrongHttpMethodReturnsMethodNotAllowed() throws Exception {
        mockMvc.perform(get("/api/contact"))
                .andExpect(status().isMethodNotAllowed())
                .andExpect(jsonPath("$.error").value("Method Not Allowed"));
    }

    @Test
    void unknownEndpointReturnsNotFound() throws Exception {
        mockMvc.perform(get("/api/does-not-exist"))
                .andExpect(status().isNotFound())
                .andExpect(jsonPath("$.error").value("Not Found"));
    }
}
