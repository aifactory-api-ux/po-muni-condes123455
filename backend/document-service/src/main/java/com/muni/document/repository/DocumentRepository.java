package com.muni.document.repository;

import com.muni.shared.models.Documento;
import org.springframework.stereotype.Repository;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Repository
public class DocumentRepository {

    private final List<Documento> documentos = new ArrayList<>();

    public Documento save(Documento documento) {
        documentos.removeIf(d -> d.getId().equals(documento.getId()));
        documentos.add(documento);
        return documento;
    }

    public Documento findById(String id) {
        return documentos.stream()
                .filter(d -> d.getId().equals(id))
                .findFirst()
                .orElse(null);
    }

    public List<Documento> findByFichaId(String fichaId) {
        return documentos.stream()
                .filter(d -> d.getFichaId().equals(fichaId))
                .collect(Collectors.toList());
    }

    public List<Documento> findAll() {
        return new ArrayList<>(documentos);
    }
}