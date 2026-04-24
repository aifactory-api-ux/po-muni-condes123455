package com.muni.pac.service;

import com.muni.pac.repository.ItemRepository;
import com.muni.shared.models.RequerimientoFicha;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ItemService {

    private final ItemRepository itemRepository;

    public ItemService(ItemRepository itemRepository) {
        this.itemRepository = itemRepository;
    }

    public RequerimientoFicha addItem(String pacFichaId, String description, String itemId, Integer quantity, Double estimatedCost) {
        RequerimientoFicha req = new RequerimientoFicha();
        req.setId(java.util.UUID.randomUUID().toString());
        req.setPacFichaId(pacFichaId);
        req.setDescription(description);
        req.setItemId(itemId);
        req.setQuantity(quantity);
        req.setEstimatedCost(estimatedCost);
        return itemRepository.save(req);
    }

    public List<RequerimientoFicha> getItemsByFichaId(String pacFichaId) {
        return itemRepository.findByPacFichaId(pacFichaId);
    }
}