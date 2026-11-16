package com.witaloferreira.applytrack.controller;

import com.witaloferreira.applytrack.dto.user.UserLoginRequest;
import com.witaloferreira.applytrack.dto.user.UserRequest;
import com.witaloferreira.applytrack.dto.user.UserResponse;
import com.witaloferreira.applytrack.service.UserService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpHeaders;
import org.springframework.http.ResponseCookie;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.net.URI;

@RestController
@RequestMapping("/auth")
public class AuthController {
    private final UserService userService;

    @Value("${app.cookie.secure}")
    private boolean cookieSecure;
    @Value("${app.cookie.same-site}")
    private String cookieSameSite;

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
                .secure(cookieSecure) // pfv lembrar de mudar quando subir pra produção
                .sameSite(cookieSameSite)
                .path("/")
                .maxAge(3600)
                .build();

        return ResponseEntity.ok().header(HttpHeaders.SET_COOKIE, cookie.toString()).body("Login Success");
    }
    
    // verificar se o usuário está logado
    @GetMapping("/me")
    public ResponseEntity<UserResponse> me(Authentication authentication) {
        Long userId = Long.parseLong(authentication.getName());
        UserResponse obj = userService.findById(userId);
        return ResponseEntity.ok(obj);
    }

    @PostMapping("/logout")
    public ResponseEntity<?> logout() {
        // cria o mesmo cookie do login, mas com tempo de vida 0
        ResponseCookie cookie = ResponseCookie.from("token_jwt", "")
                .httpOnly(true)
                .secure(cookieSecure)
                .sameSite(cookieSameSite)
                .path("/")
                .maxAge(0) // <-- 0 segundos faz o navegador deletar o cookie na hora
                .build();

        return ResponseEntity.ok()
                .header(HttpHeaders.SET_COOKIE, cookie.toString())
                .body("Successfully logged out");
    }
}
