package com.muni.pac.repository;

import com.muni.shared.models.RequerimientoFicha;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Repository
public class ItemRepository {

    private final List<RequerimientoFicha> items = new ArrayList<>();

    public RequerimientoFicha save(RequerimientoFicha item) {
        items.removeIf(i -> i.getId().equals(item.getId()));
        items.add(item);
        return item;
    }

    public RequerimientoFicha findById(String id) {
        return items.stream()
                .filter(i -> i.getId().equals(id))
                .findFirst()
                .orElse(null);
    }

    public List<RequerimientoFicha> findByPacFichaId(String pacFichaId) {
        return items.stream()
                .filter(i -> i.getPacFichaId().equals(pacFichaId))
                .collect(Collectors.toList());
    }

    public List<RequerimientoFicha> findAll() {
        return new ArrayList<>(items);
    }
}