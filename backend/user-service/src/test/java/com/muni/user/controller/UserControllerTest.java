package com.muni.user.controller;

import com.muni.user.service.UserService;
import com.muni.user.repository.UserRepository;
import com.muni.shared.models.User;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Arrays;
import java.util.List;

import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(UserController.class)
class UserControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private UserService userService;

    @MockBean
    private UserRepository userRepository;

    private User testUser;

    @BeforeEach
    void setUp() {
        testUser = new User("1", "Juan Perez", "juan@test.com", "Usuario PAC");
    }

    @Test
    void getUser_returnsUser() throws Exception {
        when(userService.getUser("1")).thenReturn(testUser);

        mockMvc.perform(get("/users/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value("1"))
                .andExpect(jsonPath("$.name").value("Juan Perez"))
                .andExpect(jsonPath("$.role").value("Usuario PAC"));
    }

    @Test
    void getUser_returnsNotFound_whenUserDoesNotExist() throws Exception {
        when(userService.getUser("999")).thenReturn(null);

        mockMvc.perform(get("/users/999"))
                .andExpect(status().isNotFound());
    }

    @Test
    void getUsers_returnsAllUsers() throws Exception {
        List<User> users = Arrays.asList(testUser, new User("2", "Maria", "maria@test.com", "Admin"));
        when(userService.getAllUsers()).thenReturn(users);

        mockMvc.perform(get("/users"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(2));
    }

    @Test
    void getUsers_filteredByRole() throws Exception {
        List<User> filteredUsers = Arrays.asList(testUser);
        when(userService.getUsersByRole("Usuario PAC")).thenReturn(filteredUsers);

        mockMvc.perform(get("/users").param("role", "Usuario PAC"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(1));
    }

    @Test
    void health_returnsHealthyStatus() throws Exception {
        mockMvc.perform(get("/users/health"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("healthy"))
                .andExpect(jsonPath("$.service").value("user-service"));
    }
}