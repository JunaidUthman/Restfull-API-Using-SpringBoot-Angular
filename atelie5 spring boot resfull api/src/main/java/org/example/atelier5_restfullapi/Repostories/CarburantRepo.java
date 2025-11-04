package org.example.atelier5_restfullapi.Repostories;

import org.example.atelier5_restfullapi.entities.Carburant;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CarburantRepo extends JpaRepository<Carburant, Integer> {
}
