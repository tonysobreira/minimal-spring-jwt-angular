package com.example.minijwtapi;

import java.util.List;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import com.example.minijwtapi.entity.User;
import com.example.minijwtapi.repository.UserRepository;

import jakarta.annotation.PostConstruct;

@Component
public class DataInitializer {

	private final UserRepository userRepository;
	private final PasswordEncoder passwordEncoder;

	public DataInitializer(UserRepository userRepository, PasswordEncoder passwordEncoder) {
		this.userRepository = userRepository;
		this.passwordEncoder = passwordEncoder;
	}

	@PostConstruct
	public void init() {
		if (userRepository.count() == 0) {
			User admin = new User();
			admin.setUsername("admin");
			admin.setPassword(passwordEncoder.encode("admin123"));
			admin.setRoles(List.of("ROLE_ADMIN", "ROLE_USER"));
			userRepository.save(admin);

			User user = new User();
			user.setUsername("user");
			user.setPassword(passwordEncoder.encode("user123"));
			user.setRoles(List.of("ROLE_USER"));
			userRepository.save(user);
		}
	}

}