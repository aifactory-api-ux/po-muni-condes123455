package com.muni.pac.repository;

import com.muni.shared.models.PacFicha;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Repository
public class FichaRepository {

    private final List<PacFicha> fichas = new ArrayList<>();

    public PacFicha save(PacFicha ficha) {
        fichas.removeIf(f -> f.getId().equals(ficha.getId()));
        fichas.add(ficha);
        return ficha;
    }

    public PacFicha findById(String id) {
        return fichas.stream()
                .filter(f -> f.getId().equals(id))
                .findFirst()
                .orElse(null);
    }

    public List<PacFicha> findByUserId(String userId) {
        return fichas.stream()
                .filter(f -> f.getUserId().equals(userId))
                .collect(Collectors.toList());
    }

    public List<PacFicha> findAll() {
        return new ArrayList<>(fichas);
    }
}