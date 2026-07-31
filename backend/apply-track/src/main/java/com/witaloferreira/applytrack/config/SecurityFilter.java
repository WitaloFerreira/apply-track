package com.witaloferreira.applytrack.config;

import com.witaloferreira.applytrack.exception.InvalidTokenException;
import com.witaloferreira.applytrack.repository.UserRepository;
import com.witaloferreira.applytrack.service.TokenService;
import jakarta.servlet.FilterChain;
import jakarta.servlet.ServletException;
import jakarta.servlet.http.Cookie;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpServletResponse;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Component;
import org.springframework.web.filter.OncePerRequestFilter;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.Collections;

@Component
public class SecurityFilter extends OncePerRequestFilter {

    private final TokenService tokenService;
    private final UserRepository userRepository;

    public SecurityFilter(TokenService tokenService, UserRepository userRepository) {
        this.tokenService = tokenService;
        this.userRepository = userRepository;
    }
    @Override
    protected void doFilterInternal(HttpServletRequest request, HttpServletResponse response, FilterChain filterChain) throws ServletException, IOException {
        try{
            String token = this.recoverToken(request);
            if(token != null) {
                String id = this.tokenService.validateToken(token);
                if(!id.isEmpty()) {
                    var user = userRepository.findById(Long.parseLong(id)).orElseThrow(() -> new RuntimeException("User not found"));
                    var authentication = new UsernamePasswordAuthenticationToken(user.getId().toString(), null, Collections.emptyList());
                    SecurityContextHolder.getContext().setAuthentication(authentication);
                }
            }
            filterChain.doFilter(request, response);
        } catch (InvalidTokenException ex) {
            response.setStatus(HttpServletResponse.SC_UNAUTHORIZED);
            response.setContentType("application/json");

            String jsonError = """
                    {
                        "timestamp": "%s",
                        "status": 401,
                        "error": "Unauthorized",
                        "message": "%s",
                        "path": "%s"
                    }
                    """.formatted(LocalDateTime.now().toString(), ex.getMessage(), request.getRequestURI());

            response.getWriter().write(jsonError);
        }
    }

    // método auxiliar para extrair o token do cabeçalho
    private String recoverToken(HttpServletRequest request) {
        if(request.getCookies() != null) {
            for (Cookie cookie : request.getCookies()) {
                if(cookie.getName().equals("token_jwt")) {
                    return cookie.getValue();
                }
            }
        }
        return null;
    }
}
