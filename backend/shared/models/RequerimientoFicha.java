package com.muni.shared.models;

public class RequerimientoFicha {
    private String id;
    private String pacFichaId;
    private String description;
    private String itemId;
    private Integer quantity;
    private Double estimatedCost;

    public RequerimientoFicha() {}

    public RequerimientoFicha(String id, String pacFichaId, String description, String itemId, Integer quantity, Double estimatedCost) {
        this.id = id;
        this.pacFichaId = pacFichaId;
        this.description = description;
        this.itemId = itemId;
        this.quantity = quantity;
        this.estimatedCost = estimatedCost;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getPacFichaId() {
        return pacFichaId;
    }

    public void setPacFichaId(String pacFichaId) {
        this.pacFichaId = pacFichaId;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public String getItemId() {
        return itemId;
    }

    public void setItemId(String itemId) {
        this.itemId = itemId;
    }

    public Integer getQuantity() {
        return quantity;
    }

    public void setQuantity(Integer quantity) {
        this.quantity = quantity;
    }

    public Double getEstimatedCost() {
        return estimatedCost;
    }

    public void setEstimatedCost(Double estimatedCost) {
        this.estimatedCost = estimatedCost;
    }
}