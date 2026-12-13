package com.eventease.serviceImpl;



import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.eventease.dto.LoginRequest;
import com.eventease.dto.RegisterRequest;
import com.eventease.entity.User;
import com.eventease.exception.EmailAlreadyExistsException;
import com.eventease.exception.InvalidCredentialsException;
import com.eventease.repository.UserRepository;
import com.eventease.service.AuthService;

@Service
public class AuthServiceImpl implements AuthService{
	
	@Autowired
	UserRepository userRepository;
	
	@Autowired
	PasswordEncoder passwordEncoder;

	@Override
	public User register(RegisterRequest request) {
		
		if(userRepository.existsByEmail(request.getEmail())) {
			throw new EmailAlreadyExistsException("Email already Exists");
		}
		
		
		User user = new User();
		user.setName(request.getName());
		user.setEmail(request.getEmail());
		user.setPassword(passwordEncoder.encode(request.getPassword()));
		user.setRole("USER");
		
		
		return userRepository.save(user);
	}

	@Override
	public User login(LoginRequest request) {

	    User user = userRepository.findByEmail(request.getEmail())
	            .orElseThrow(() ->
	                    new InvalidCredentialsException(
	                            "Invalid email or password"));

	    if (!passwordEncoder.matches(
	            request.getPassword(), user.getPassword())) {

	        throw new InvalidCredentialsException(
	                "Invalid email or password");
	    }

	    return user;
	}

	
}
