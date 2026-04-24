package com.muni.item.controller;

import com.muni.item.service.ItemService;
import com.muni.item.repository.ItemRepository;
import com.muni.shared.models.ItemCompra;
import org.junit.jupiter.api.BeforeEach;
import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.test.web.servlet.MockMvc;

import java.util.Arrays;
import java.util.List;

import static org.mockito.Mockito.*;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.*;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.*;

@WebMvcTest(ItemController.class)
class ItemControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private ItemService itemService;

    @MockBean
    private ItemRepository itemRepository;

    private ItemCompra testItem;

    @BeforeEach
    void setUp() {
        testItem = new ItemCompra("1", "ITEM-001", "Lapices", "Oficina");
    }

    @Test
    void getItem_returnsItem() throws Exception {
        when(itemService.getItem("1")).thenReturn(testItem);

        mockMvc.perform(get("/items/1"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.id").value("1"))
                .andExpect(jsonPath("$.code").value("ITEM-001"))
                .andExpect(jsonPath("$.name").value("Lapices"));
    }

    @Test
    void getItem_returnsNotFound_whenItemDoesNotExist() throws Exception {
        when(itemService.getItem("999")).thenReturn(null);

        mockMvc.perform(get("/items/999"))
                .andExpect(status().isNotFound());
    }

    @Test
    void getItems_returnsAllItems() throws Exception {
        List<ItemCompra> items = Arrays.asList(testItem, new ItemCompra("2", "ITEM-002", "Papel A4", "Oficina"));
        when(itemService.getAllItems()).thenReturn(items);

        mockMvc.perform(get("/items"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.length()").value(2));
    }

    @Test
    void health_returnsHealthyStatus() throws Exception {
        mockMvc.perform(get("/items/health"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("healthy"))
                .andExpect(jsonPath("$.service").value("item-service"));
    }
}