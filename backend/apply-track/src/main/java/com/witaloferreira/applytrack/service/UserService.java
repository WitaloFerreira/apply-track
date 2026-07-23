package com.witaloferreira.applytrack.service;

import com.witaloferreira.applytrack.dto.user.LoginResponse;
import com.witaloferreira.applytrack.dto.user.UserLoginRequest;
import com.witaloferreira.applytrack.dto.user.UserRequest;
import com.witaloferreira.applytrack.dto.user.UserResponse;
import com.witaloferreira.applytrack.entity.User;
import com.witaloferreira.applytrack.exception.EmailAlreadyExistsException;
import com.witaloferreira.applytrack.exception.InvalidCredentialsException;
import com.witaloferreira.applytrack.exception.ResourceNotFoundException;
import com.witaloferreira.applytrack.mapper.UserMapper;
import com.witaloferreira.applytrack.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {
    private final UserRepository userRepository;
    private final UserMapper userMapper;
    private final PasswordEncoder passwordEncoder;
    private final TokenService tokenService;

    public UserService(UserRepository userRepository, UserMapper userMapper,  PasswordEncoder passwordEncoder,  TokenService tokenService) {
        this.userRepository = userRepository;
        this.userMapper = userMapper;
        this.passwordEncoder = passwordEncoder;
        this.tokenService = tokenService;
    }

    private User findByEmail(String email) {
         return userRepository.findByEmail(email).orElseThrow(() -> new ResourceNotFoundException("User not found"));
    }

    public UserResponse findById(Long id) {
        User obj = userRepository.findById(id).orElseThrow(() -> new ResourceNotFoundException("User not found"));
        return userMapper.toResponse(obj);
    }

    public Boolean existsByEmail(String email)  {
        return userRepository.existsByEmailEquals(email);
    }

    public UserResponse register(UserRequest userRequest) {
        User obj = userMapper.toEntity(userRequest);
        if(existsByEmail(obj.getEmail())) {
            throw new EmailAlreadyExistsException("Email already exists");
        }
        obj.setPassword(passwordEncoder.encode(obj.getPassword()));
        User savedUser = userRepository.save(obj);
        return  userMapper.toResponse(savedUser);
    }

    public LoginResponse login(UserLoginRequest request) {
        User user = findByEmail(request.email());
        if(passwordEncoder.matches(request.password(), user.getPassword())) {
            String token = tokenService.generateToken(user);
            return new LoginResponse(token);
        } else {
            throw new InvalidCredentialsException("Invalid credentials");
        }
    }
}