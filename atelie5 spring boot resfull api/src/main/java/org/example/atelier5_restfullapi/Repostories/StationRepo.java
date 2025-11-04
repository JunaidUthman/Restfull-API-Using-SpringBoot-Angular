package org.example.atelier5_restfullapi.Repostories;


import org.example.atelier5_restfullapi.entities.Station;
import org.springframework.data.jpa.repository.JpaRepository;

public interface StationRepo extends JpaRepository<Station, Integer> {

}
