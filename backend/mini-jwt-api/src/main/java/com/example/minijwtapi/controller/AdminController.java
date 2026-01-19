package com.example.minijwtapi.controller;

import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.example.minijwtapi.dto.AdminResponse;

@RestController
@RequestMapping("/api/admin")
public class AdminController {

	// ADMIN only endpoint example
	@GetMapping("/admin-only")
	@PreAuthorize("hasRole('ADMIN')")
	public AdminResponse adminOnly() {
		return new AdminResponse("Hello ADMIN!");
	}

}