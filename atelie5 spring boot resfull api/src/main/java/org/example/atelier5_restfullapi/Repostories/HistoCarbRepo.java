package org.example.atelier5_restfullapi.Repostories;

import org.example.atelier5_restfullapi.entities.HistoCarb;
import org.example.atelier5_restfullapi.entities.Station;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface HistoCarbRepo extends JpaRepository<HistoCarb, Integer> {
    List<HistoCarb> findByStation(Station station);
}
