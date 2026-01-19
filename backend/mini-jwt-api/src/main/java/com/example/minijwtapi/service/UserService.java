package com.example.minijwtapi.service;

import java.util.List;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import com.example.minijwtapi.dto.UserDto;
import com.example.minijwtapi.entity.User;
import com.example.minijwtapi.repository.UserRepository;

@Service
public class UserService {

	private final UserRepository userRepository;
	private final PasswordEncoder passwordEncoder;

	public UserService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
		this.userRepository = userRepository;
		this.passwordEncoder = passwordEncoder;
	}

	public List<UserDto> getAllUsers() {
		return this.userRepository.findAll().stream().map(u -> new UserDto(u.getId(), u.getUsername(), u.getRoles()))
				.toList();
	}

	public UserDto createUser(User user) {
		user.setPassword(passwordEncoder.encode(user.getPassword()));
		if (user.getRoles() == null || user.getRoles().isEmpty()) {
			user.setRoles(List.of("ROLE_USER"));
		}
		User saved = userRepository.save(user);
		return new UserDto(saved.getId(), saved.getUsername(), saved.getRoles());
	}

}
