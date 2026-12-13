
package com.eventease.controller;

import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;

import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.boot.webmvc.test.autoconfigure.AutoConfigureMockMvc;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;
import org.springframework.transaction.annotation.Transactional;

@SpringBootTest
@AutoConfigureMockMvc(addFilters = false)
@Transactional
public class AuthControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @Test
    void shouldRegisterNewUserSuccessfully() throws Exception {

        String requestBody = """
                {
                    "name": "Rohit",
                    "email": "rohit.test@example.com",
                    "password": "Test@123"
                }
                """;

        mockMvc.perform(post("/api/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content(requestBody))
                .andExpect(status().isCreated());
        
     // Second registration with the same email should fail
        mockMvc.perform(post("/api/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content(requestBody))
                .andExpect(status().isConflict());
    }
    
    @Test
    void shouldReturnBadRequestWhenNameIsBlank() throws Exception {

        String requestBody = """
                {
                    "name": "",
                    "email": "blankname@example.com",
                    "password": "Test@123"
                }
                """;

        mockMvc.perform(post("/api/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content(requestBody))
                .andExpect(status().isBadRequest());
    }
    
    @Test
    void shouldReturnBadRequestWhenEmailIsInvalid() throws Exception {

        String requestBody = """
                {
                    "name": "Rohit",
                    "email": "invalid-email",
                    "password": "Test@123"
                }
                """;

        mockMvc.perform(post("/api/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content(requestBody))
                .andExpect(status().isBadRequest());
    }
    
    @Test
    void shouldReturnBadRequestWhenPasswordIsBlank() throws Exception {

        String requestBody = """
                {
                    "name": "Rohit",
                    "email": "blankpassword@example.com",
                    "password": ""
                }
                """;

        mockMvc.perform(post("/api/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content(requestBody))
                .andExpect(status().isBadRequest());
    }
    
    @Test
    void shouldLoginUserWithValidCredentials() throws Exception {

        String registerRequest = """
                {
                    "name": "Rohit",
                    "email": "login@example.com",
                    "password": "Test@123"
                }
                """;

        mockMvc.perform(post("/api/auth/register")
                .contentType(MediaType.APPLICATION_JSON)
                .content(registerRequest))
                .andExpect(status().isCreated());

        String loginRequest = """
                {
                    "email": "login@example.com",
                    "password": "Test@123"
                }
                """;

        mockMvc.perform(post("/api/auth/login")
                .contentType(MediaType.APPLICATION_JSON)
                .content(loginRequest))
                .andExpect(status().isOk());
    }
}
