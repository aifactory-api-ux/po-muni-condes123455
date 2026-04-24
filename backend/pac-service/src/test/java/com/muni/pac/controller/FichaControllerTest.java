package com.muni.pac.controller;

import com.muni.pac.service.FichaService;
import com.muni.pac.repository.FichaRepository;
import com.muni.pac.repository.ItemRepository;
import com.muni.shared.models.PacFicha;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.test.web.servlet.MockMvc;

import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;

import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(FichaController.class)
class FichaControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private FichaService fichaService;

    @MockBean
    private FichaRepository fichaRepository;

    @MockBean
    private ItemRepository itemRepository;

    private PacFicha testFicha;

    @BeforeEach
    void setUp() {
        testFicha = new PacFicha("1", "user1", "Test Ficha", LocalDateTime.now(), LocalDateTime.now(), "draft");
    }

    @Test
    void createFicha_returnsCreated() throws Exception {
        when(fichaService.createFicha("user1", "Test Ficha", "draft")).thenReturn(testFicha);

        mockMvc.perform(post("/fichas")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"userId\":\"user1\",\"title\":\"Test Ficha\",\"status\":\"draft\"}"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value("1"))
                .andExpect(jsonPath("$.userId").value("user1"))
                .andExpect(jsonPath("$.title").value("Test Ficha"));
    }

    @Test
    void createFicha_returnsBadRequest_whenMissingFields() throws Exception {
        mockMvc.perform(post("/fichas")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{\"userId\":\"user1\"}"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void getFicha_returnsFicha() throws Exception {
        when(fichaService.getFicha("1")).thenReturn(testFicha);

        mockMvc.perform(get("/fichas/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value("1"));
    }

    @Test
    void getFicha_returnsNotFound_whenNotExists() throws Exception {
        when(fichaService.getFicha("999")).thenReturn(null);

        mockMvc.perform(get("/fichas/999"))
                .andExpect(status().isNotFound());
    }

    @Test
    void getFichas_returnsAll() throws Exception {
        List<PacFicha> fichas = Arrays.asList(testFicha);
        when(fichaService.getAllFichas()).thenReturn(fichas);

        mockMvc.perform(get("/fichas"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(1));
    }

    @Test
    void getFichas_filteredByUserId() throws Exception {
        List<PacFicha> fichas = Arrays.asList(testFicha);
        when(fichaService.getFichasByUserId("user1")).thenReturn(fichas);

        mockMvc.perform(get("/fichas").param("userId", "user1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(1));
    }

    @Test
    void health_returnsHealthyStatus() throws Exception {
        mockMvc.perform(get("/fichas/health"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("healthy"))
                .andExpect(jsonPath("$.service").value("pac-service"));
    }
}