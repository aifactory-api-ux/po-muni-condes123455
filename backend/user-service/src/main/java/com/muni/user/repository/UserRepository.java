package com.muni.user.repository;

import com.muni.shared.models.User;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Repository
public class UserRepository {

    private final List<User> users = new ArrayList<>();

    public UserRepository() {
        users.add(new User("1", "Juan Perez", "juan.perez@muni.cl", "Usuario PAC"));
        users.add(new User("2", "Maria Gonzalez", "maria.gonzalez@muni.cl", "Administrador PAC"));
        users.add(new User("3", "Carlos Rodriguez", "carlos.rodriguez@muni.cl", "Usuario PAC"));
        users.add(new User("4", "Ana Martinez", "ana.martinez@muni.cl", "Usuario"));
    }

    public User save(User user) {
        users.removeIf(u -> u.getId().equals(user.getId()));
        users.add(user);
        return user;
    }

    public User findById(String id) {
        return users.stream()
                .filter(u -> u.getId().equals(id))
                .findFirst()
                .orElse(null);
    }

    public List<User> findByRole(String role) {
        return users.stream()
                .filter(u -> u.getRole().equals(role))
                .collect(Collectors.toList());
    }

    public List<User> findAll() {
        return new ArrayList<>(users);
    }
}