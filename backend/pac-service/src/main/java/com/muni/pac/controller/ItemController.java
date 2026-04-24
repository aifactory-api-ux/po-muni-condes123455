package com.muni.pac.controller;

import com.muni.pac.service.ItemService;
import com.muni.shared.models.RequerimientoFicha;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/fichas")
public class ItemController {

    private final ItemService itemService;

    public ItemController(ItemService itemService) {
        this.itemService = itemService;
    }

    @PostMapping("/{id}/items")
    public ResponseEntity<RequerimientoFicha> addItem(@PathVariable String id, @RequestBody Map<String, Object> request) {
        String description = (String) request.get("description");
        String itemId = (String) request.get("itemId");
        Integer quantity = (Integer) request.get("quantity");
        Double estimatedCost = ((Number) request.get("estimatedCost")).doubleValue();

        if (description == null || itemId == null || quantity == null || estimatedCost == null) {
            return ResponseEntity.badRequest().build();
        }

        RequerimientoFicha req = itemService.addItem(id, description, itemId, quantity, estimatedCost);
        return ResponseEntity.ok(req);
    }

    @GetMapping("/{id}/items")
    public ResponseEntity<List<RequerimientoFicha>> getItems(@PathVariable String id) {
        return ResponseEntity.ok(itemService.getItemsByFichaId(id));
    }
}