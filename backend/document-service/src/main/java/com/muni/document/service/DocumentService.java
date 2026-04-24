package com.muni.document.service;

import com.muni.document.repository.DocumentRepository;
import com.muni.shared.models.Documento;
import com.muni.shared.utils.DateUtils;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;

@Service
public class DocumentService {

    private final DocumentRepository documentRepository;

    public DocumentService(DocumentRepository documentRepository) {
        this.documentRepository = documentRepository;
    }

    public Documento uploadDocument(String fichaId, String type, String url) {
        Documento documento = new Documento();
        documento.setId(UUID.randomUUID().toString());
        documento.setFichaId(fichaId);
        documento.setType(type);
        documento.setUrl(url);
        documento.setUploadedAt(DateUtils.now());
        return documentRepository.save(documento);
    }

    public List<Documento> getDocumentosByFichaId(String fichaId) {
        return documentRepository.findByFichaId(fichaId);
    }

    public Documento getDocumento(String id) {
        return documentRepository.findById(id);
    }
}