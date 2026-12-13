package com.eventease.service;

import com.eventease.dto.LoginRequest;
import com.eventease.dto.RegisterRequest;
import com.eventease.entity.User;

public interface AuthService {
	
	User register(RegisterRequest request);
	
	User login(LoginRequest loginRequest);

}
