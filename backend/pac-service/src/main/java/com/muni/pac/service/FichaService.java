package com.muni.pac.service;

import com.muni.pac.repository.FichaRepository;
import com.muni.pac.repository.ItemRepository;
import com.muni.shared.models.PacFicha;
import com.muni.shared.models.RequerimientoFicha;
import com.muni.shared.utils.DateUtils;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
public class FichaService {

    private final FichaRepository fichaRepository;
    private final ItemRepository itemRepository;

    public FichaService(FichaRepository fichaRepository, ItemRepository itemRepository) {
        this.fichaRepository = fichaRepository;
        this.itemRepository = itemRepository;
    }

    public PacFicha createFicha(String userId, String title, String status) {
        PacFicha ficha = new PacFicha();
        ficha.setId(UUID.randomUUID().toString());
        ficha.setUserId(userId);
        ficha.setTitle(title);
        ficha.setStatus(status);
        LocalDateTime now = DateUtils.now();
        ficha.setCreatedAt(now);
        ficha.setUpdatedAt(now);
        return fichaRepository.save(ficha);
    }

    public PacFicha getFicha(String id) {
        return fichaRepository.findById(id);
    }

    public List<PacFicha> getFichasByUserId(String userId) {
        return fichaRepository.findByUserId(userId);
    }

    public List<PacFicha> getAllFichas() {
        return fichaRepository.findAll();
    }

    public RequerimientoFicha addRequerimiento(String pacFichaId, String description, String itemId, Integer quantity, Double estimatedCost) {
        RequerimientoFicha req = new RequerimientoFicha();
        req.setId(UUID.randomUUID().toString());
        req.setPacFichaId(pacFichaId);
        req.setDescription(description);
        req.setItemId(itemId);
        req.setQuantity(quantity);
        req.setEstimatedCost(estimatedCost);
        return itemRepository.save(req);
    }

    public List<RequerimientoFicha> getRequerimientosByFichaId(String pacFichaId) {
        return itemRepository.findByPacFichaId(pacFichaId);
    }
}