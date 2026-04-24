package com.muni.item.repository;

import com.muni.shared.models.ItemCompra;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Repository
public class ItemRepository {

    private final List<ItemCompra> items = new ArrayList<>();

    public ItemRepository() {
        items.add(new ItemCompra("1", "ITEM-001", "Lapices", "Oficina"));
        items.add(new ItemCompra("2", "ITEM-002", "Papel A4", "Oficina"));
        items.add(new ItemCompra("3", "ITEM-003", "Computador", "Tecnologia"));
        items.add(new ItemCompra("4", "ITEM-004", "Silla ergonomica", "Mobiliario"));
        items.add(new ItemCompra("5", "ITEM-005", "Impresora", "Tecnologia"));
    }

    public ItemCompra save(ItemCompra item) {
        items.removeIf(i -> i.getId().equals(item.getId()));
        items.add(item);
        return item;
    }

    public ItemCompra findById(String id) {
        return items.stream()
                .filter(i -> i.getId().equals(id))
                .findFirst()
                .orElse(null);
    }

    public List<ItemCompra> findAll() {
        return new ArrayList<>(items);
    }
}