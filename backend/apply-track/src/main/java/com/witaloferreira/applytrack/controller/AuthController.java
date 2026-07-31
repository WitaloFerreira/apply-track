package com.witaloferreira.applytrack.controller;

import com.witaloferreira.applytrack.dto.user.UserLoginRequest;
import com.witaloferreira.applytrack.dto.user.UserRequest;
import com.witaloferreira.applytrack.dto.user.UserResponse;
import com.witaloferreira.applytrack.service.UserService;
import jakarta.validation.Valid;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.net.URI;

@RestController
@RequestMapping("/auth")
public class AuthController {
    private final UserService userService;

    public AuthController(UserService userService) {
        this.userService = userService;
    }

    @PostMapping("/register")
    public ResponseEntity<UserResponse> register(@Valid @RequestBody UserRequest userRequest) {
        UserResponse obj = userService.register(userRequest);
        URI uri = ServletUriComponentsBuilder.fromCurrentRequest().path("/{id}").buildAndExpand(obj.id()).toUri();
        return ResponseEntity.created(uri).body(obj);
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody @Valid UserLoginRequest request) {
        String token = userService.login(request);

        ResponseCookie cookie = ResponseCookie.from("token_jwt", token)
                .httpOnly(true)
                .secure(false) // pfv lembrar de mudar quando subir pra produção
                .path("/")
                .maxAge(3600)
                .build();

        return ResponseEntity.ok().header(HttpHeaders.SET_COOKIE, cookie.toString()).body("Login Success");
    }
}
