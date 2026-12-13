
package com.eventease.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.eventease.dto.LoginRequest;
import com.eventease.dto.RegisterRequest;
import com.eventease.dto.RegisterResponse;
import com.eventease.entity.User;
import com.eventease.service.AuthService;

import jakarta.validation.Valid;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    @PostMapping("/register")
    public ResponseEntity<RegisterResponse> register(
            @Valid @RequestBody RegisterRequest request) {

        User user = authService.register(request);
        
        RegisterResponse response = new RegisterResponse(user.getId(), user.getName(), user.getEmail(), user.getRole());

        return new ResponseEntity<>(response, HttpStatus.CREATED);
    }
    
    @PostMapping("/login")
    public ResponseEntity<RegisterResponse> login(
            @Valid @RequestBody LoginRequest request) {

        User user = authService.login(request);

        RegisterResponse response = new RegisterResponse(
                user.getId(),
                user.getName(),
                user.getEmail(),
                user.getRole()
        );

        return ResponseEntity.ok(response);
    }
}
