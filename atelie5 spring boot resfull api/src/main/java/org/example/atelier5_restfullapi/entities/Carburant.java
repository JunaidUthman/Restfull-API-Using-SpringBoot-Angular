package org.example.atelier5_restfullapi.entities;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;

import java.util.List;

@Entity
public class Carburant {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private int id;

    private String nom;

    private String description;

    @JsonIgnore
    @OneToMany(mappedBy = "carburant")
    private List<HistoCarb> carburants;

    public int getId() {
        return id;
    }

    public void setId(int id) {
        this.id = id;
    }

    public String getNom() {
        return nom;
    }

    public void setNom(String nom) {
        this.nom = nom;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }

    public List<HistoCarb> getCarburants() {
        return carburants;
    }

    public void setCarburants(List<HistoCarb> carburants) {
        this.carburants = carburants;
    }
}
