package org.example.atelier5_restfullapi.entities;


import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Entity
@Getter
@Setter
public class Station {

    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Integer id;

    private String nom;
    private String ville;
    private String adress;

    @JsonIgnore
    @OneToMany(mappedBy = "station")
    private List<HistoCarb> histoCarbList;
}
