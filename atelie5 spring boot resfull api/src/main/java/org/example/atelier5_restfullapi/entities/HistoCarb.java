package org.example.atelier5_restfullapi.entities;


import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.Date;

@Entity
@Getter

@Setter
public class HistoCarb {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private int id;

    private Date date;
    private float prix;

    @JsonIgnore
    @ManyToOne
    private Station station;

    @JsonIgnore
    @ManyToOne
    private Carburant carburant;



}
