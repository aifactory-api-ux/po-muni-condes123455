package com.muni.document.controller;

import com.muni.document.service.DocumentService;
import com.muni.shared.models.Documento;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
public class DocumentController {

    private final DocumentService documentService;

    public DocumentController(DocumentService documentService) {
        this.documentService = documentService;
    }

    @PostMapping("/documentos")
    public ResponseEntity<Documento> uploadDocument(@RequestBody Map<String, String> request) {
        String fichaId = request.get("fichaId");
        String type = request.get("type");
        String url = request.get("url");

        if (fichaId == null || type == null || url == null) {
            return ResponseEntity.badRequest().build();
        }

        Documento documento = documentService.uploadDocument(fichaId, type, url);
        return ResponseEntity.ok(documento);
    }

    @GetMapping("/fichas/{id}/documentos")
    public ResponseEntity<List<Documento>> getDocumentos(@PathVariable String id) {
        return ResponseEntity.ok(documentService.getDocumentosByFichaId(id));
    }

    @GetMapping("/health")
    public ResponseEntity<Map<String, String>> health() {
        return ResponseEntity.ok(Map.of("status", "healthy", "service", "document-service"));
    }
}