package com.witaloferreira.applytrack.service;

import com.witaloferreira.applytrack.dto.user.UserRequest;
import com.witaloferreira.applytrack.dto.user.UserResponse;
import com.witaloferreira.applytrack.entity.User;
import com.witaloferreira.applytrack.mapper.UserMapper;
import com.witaloferreira.applytrack.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {
    private final UserRepository userRepository;
    private final UserMapper userMapper;
    private final PasswordEncoder passwordEncoder;

    public UserService(UserRepository userRepository, UserMapper userMapper,  PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.userMapper = userMapper;
        this.passwordEncoder = passwordEncoder;
    }

    public Boolean existsByEmail(String email)  {
        return userRepository.existsByEmailEquals(email);
    }

    public UserResponse register(UserRequest userRequest) {
        User obj = userMapper.toEntity(userRequest);
        if(existsByEmail(obj.getEmail())) {
            throw new RuntimeException("Email already exists");
        }
        obj.setPassword(passwordEncoder.encode(obj.getPassword()));
        User savedUser = userRepository.save(obj);
        return  userMapper.toResponse(savedUser);
    }

    public UserResponse findById(Long id) {
        User obj = userRepository.findById(id).orElseThrow(() -> new RuntimeException("User not found"));
        return userMapper.toResponse(obj);
    }

}