package com.muni.shared.models;

import java.time.LocalDateTime;

public class Documento {
    private String id;
    private String fichaId;
    private String type;
    private String url;
    private LocalDateTime uploadedAt;

    public Documento() {}

    public Documento(String id, String fichaId, String type, String url, LocalDateTime uploadedAt) {
        this.id = id;
        this.fichaId = fichaId;
        this.type = type;
        this.url = url;
        this.uploadedAt = uploadedAt;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getFichaId() {
        return fichaId;
    }

    public void setFichaId(String fichaId) {
        this.fichaId = fichaId;
    }

    public String getType() {
        return type;
    }

    public void setType(String type) {
        this.type = type;
    }

    public String getUrl() {
        return url;
    }

    public void setUrl(String url) {
        this.url = url;
    }

    public LocalDateTime getUploadedAt() {
        return uploadedAt;
    }

    public void setUploadedAt(LocalDateTime uploadedAt) {
        this.uploadedAt = uploadedAt;
    }
}