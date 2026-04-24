package com.muni.item.service;

import com.muni.item.repository.ItemRepository;
import com.muni.shared.models.ItemCompra;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ItemService {

    private final ItemRepository itemRepository;

    public ItemService(ItemRepository itemRepository) {
        this.itemRepository = itemRepository;
    }

    public List<ItemCompra> getAllItems() {
        return itemRepository.findAll();
    }

    public ItemCompra getItem(String id) {
        return itemRepository.findById(id);
    }
}