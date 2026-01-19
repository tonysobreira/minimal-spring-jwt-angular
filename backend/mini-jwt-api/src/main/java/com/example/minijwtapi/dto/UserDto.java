package com.example.minijwtapi.dto;

import java.util.List;

public record UserDto(Long id, String username, List<String> roles) {
}