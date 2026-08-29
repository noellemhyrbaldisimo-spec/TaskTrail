package com.tasktrail.tasktrail.controller;

import com.tasktrail.tasktrail.model.User;
import com.tasktrail.tasktrail.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.Objects;
import java.util.Optional;

@RestController
@RequestMapping("/api/users")
@CrossOrigin(origins = "*")
public class UserController {

    @Autowired
    private UserRepository userRepository;

    
    @PostMapping("/register")
    public ResponseEntity<String> registerUser(@RequestBody User user) {
        System.out.println("========== NEW REGISTER REQUEST ==========");
        System.out.println("Student ID: " + user.getStudentId());
        System.out.println("Email     : " + user.getEmail());

        try {
            if (userRepository.findAll().stream()
                    .anyMatch(existingUser -> Objects.equals(existingUser.getStudentId(), user.getStudentId()))) {
                System.out.println(">>> FAILED: May kaparehong Student ID na sa database.");
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Student ID is already registered.");
            }
            if (userRepository.findAll().stream()
                    .anyMatch(existingUser -> Objects.equals(existingUser.getEmail(), user.getEmail()))) {
                System.out.println(">>> FAILED: May kaparehong Email na sa database.");
                return ResponseEntity.status(HttpStatus.BAD_REQUEST).body("Email address is already in use.");
            }

            userRepository.save(user);
            System.out.println(">>> SUCCESS: Naka-save na sa MySQL!");
            return ResponseEntity.ok("Registration successful!");

        } catch (Exception e) {
            System.out.println(">>> DATABASE / SERVER ERROR: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Database error: " + e.getMessage());
        }
    }

    
    @PostMapping("/login")
    public ResponseEntity<?> loginUser(@RequestBody User loginData) {
        System.out.println("========== LOGIN ATTEMPT ==========");
        System.out.println("Student ID : " + loginData.getStudentId());

        try {
            Optional<User> foundUser = userRepository.findAll().stream()
                .filter(u -> Objects.equals(u.getStudentId(), loginData.getStudentId()) 
                          && Objects.equals(u.getPassword(), loginData.getPassword()))
                .findFirst();

            if (foundUser.isPresent()) {
                User user = foundUser.get();
                System.out.println(">>> LOGIN SUCCESS: Welcome " + user.getName() + "!");
                return ResponseEntity.ok(user); 
            } else {
                System.out.println(">>> Log in failed. Incorrect Student ID or Password.");
                return ResponseEntity.status(HttpStatus.UNAUTHORIZED).body("Invalid Student ID or Password.");
            }

        } catch (Exception e) {
            System.out.println(">>> LOGIN ERROR: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body("Server error during login.");
        }
    }
}
