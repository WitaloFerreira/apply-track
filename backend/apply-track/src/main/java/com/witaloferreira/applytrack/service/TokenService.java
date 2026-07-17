package com.witaloferreira.applytrack.service;

import com.auth0.jwt.JWT;
import com.auth0.jwt.algorithms.Algorithm;
import com.auth0.jwt.exceptions.JWTCreationException;
import com.auth0.jwt.exceptions.JWTVerificationException;
import com.witaloferreira.applytrack.entity.User;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.time.ZoneOffset;

@Service
public class TokenService {
    @Value("${jwt.secret}")
    private String token;

    public String generateToken(User user) {
        try {
            Algorithm algorithm = Algorithm.HMAC256(token);

            return JWT.create()
                    .withIssuer("applytrack")
                    .withSubject(user.getId().toString())
                    .withExpiresAt(LocalDateTime.now().plusHours(2).toInstant(ZoneOffset.UTC))
                    .sign(algorithm);
        }  catch (JWTCreationException e) {
            throw new RuntimeException("JWT creation exception", e);
        }
    }

    public String validateToken(String token) {
        try {
            Algorithm algorithm = Algorithm.HMAC256(token);

            return  JWT.require(algorithm)
                    .withIssuer("applytrack")
                    .build()
                    .verify(token)
                    .getSubject();
        } catch (JWTVerificationException e) {
            throw new RuntimeException("JWT verification exception", e);
        }
    }
}
