package com.contacts.service;

import com.contacts.entity.Users;
import com.contacts.repository.UserRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserService {

    @Autowired
    private AuthenticationManager authmanager;

    @Autowired
    private JWTService jwtService;

    private BCryptPasswordEncoder encoder = new BCryptPasswordEncoder(12);

    @Autowired
    private UserRepo usersRepository;

    public String verify(Users user) {
        Authentication authentication = authmanager.authenticate(
                new UsernamePasswordAuthenticationToken(user.getEmail(), user.getPassword()));

        if (authentication.isAuthenticated()) {
            Users realUser = usersRepository.findByEmail(user.getEmail());
            return jwtService.generateToken(realUser.getEmail(), realUser.getRole());
        }
        return "Fail";
    }

    public Users register(Users user) {
        if (user.getPassword() == null || user.getPassword().isEmpty()) {
            throw new RuntimeException("Password is required");
        }
        
        user.setPassword(encoder.encode(user.getPassword()));
        
        if (user.getRole() == null) {
            user.setRole(Users.Role.USER);
        }
        return usersRepository.save(user);
    }
    
    public Users getById(Long id) {
        return usersRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }
    
}