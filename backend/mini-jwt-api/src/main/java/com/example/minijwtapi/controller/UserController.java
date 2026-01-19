package com.example.minijwtapi.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.minijwtapi.dto.UserDto;
import com.example.minijwtapi.entity.User;
import com.example.minijwtapi.service.UserService;

@RestController
@RequestMapping("/api/users")
public class UserController {

	private final UserService userService;

	public UserController(UserService userService) {
		this.userService = userService;
	}

	// Anyone authenticated can see the list
	@GetMapping
	public List<UserDto> getAllUsers() {
		return this.userService.getAllUsers();
	}

	// Only ADMIN can create user
	@PostMapping
	@PreAuthorize("hasRole('ADMIN')")
	public ResponseEntity<UserDto> createUser(@RequestBody User user) {
		UserDto userDto = this.userService.createUser(user);
		return ResponseEntity.ok(userDto);
	}

}