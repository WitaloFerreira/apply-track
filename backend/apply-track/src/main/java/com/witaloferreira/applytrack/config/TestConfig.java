package com.witaloferreira.applytrack.config;

import com.witaloferreira.applytrack.entity.User;
import com.witaloferreira.applytrack.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Configuration;
import org.springframework.context.annotation.Profile;
import org.springframework.security.crypto.password.PasswordEncoder;

import java.time.LocalDateTime;

@Configuration
@Profile("teste")
public class TestConfig implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;
    @Autowired
    private PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) throws Exception {
        User u1 = new User(null, "Ana Furtado", "ana@gmail.com", passwordEncoder.encode("teste90"), LocalDateTime.now());
        userRepository.save(u1);

    }
}
