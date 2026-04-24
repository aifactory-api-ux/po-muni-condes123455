package com.muni.pac.controller;

import com.muni.pac.service.FichaService;
import com.muni.shared.models.PacFicha;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/fichas")
public class FichaController {

    private final FichaService fichaService;

    public FichaController(FichaService fichaService) {
        this.fichaService = fichaService;
    }

    @PostMapping
    public ResponseEntity<PacFicha> createFicha(@RequestBody Map<String, String> request) {
        String userId = request.get("userId");
        String title = request.get("title");
        String status = request.get("status");

        if (userId == null || title == null || status == null) {
            return ResponseEntity.badRequest().build();
        }

        PacFicha ficha = fichaService.createFicha(userId, title, status);
        return ResponseEntity.ok(ficha);
    }

    @GetMapping("/{id}")
    public ResponseEntity<PacFicha> getFicha(@PathVariable String id) {
        PacFicha ficha = fichaService.getFicha(id);
        if (ficha == null) {
            return ResponseEntity.notFound().build();
        }
        return ResponseEntity.ok(ficha);
    }

    @GetMapping
    public ResponseEntity<List<PacFicha>> getFichas(@RequestParam(required = false) String userId) {
        if (userId != null) {
            return ResponseEntity.ok(fichaService.getFichasByUserId(userId));
        }
        return ResponseEntity.ok(fichaService.getAllFichas());
    }

    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        return ResponseEntity.ok(Map.of("status", "healthy", "service", "pac-service"));
    }
}