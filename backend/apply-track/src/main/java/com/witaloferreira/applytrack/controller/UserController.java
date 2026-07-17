package com.witaloferreira.applytrack.controller;

import com.witaloferreira.applytrack.dto.user.UserResponse;
import com.witaloferreira.applytrack.service.UserService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.net.URI;

@RestController
@RequestMapping("/users")
public class UserController {

    private final UserService userService;

    public UserController(UserService userService) {
        this.userService = userService;
    }

    @GetMapping("/{id}")
    public ResponseEntity<UserResponse> findById(@PathVariable Long id) {
        UserResponse obj = userService.findById(id);
        return ResponseEntity.ok().body(obj);
    }
}
