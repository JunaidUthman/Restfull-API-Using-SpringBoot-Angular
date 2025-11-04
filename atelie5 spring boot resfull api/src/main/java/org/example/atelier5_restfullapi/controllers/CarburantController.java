package org.example.atelier5_restfullapi.controllers;

import org.example.atelier5_restfullapi.Repostories.CarburantRepo;
import org.example.atelier5_restfullapi.entities.Carburant;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/carburants")
public class CarburantController {

    CarburantRepo carburantRepo;

    public CarburantController(CarburantRepo carburantRepo) {
        this.carburantRepo = carburantRepo;
    }

    @GetMapping("/getCarburant")
    public ResponseEntity<List<Carburant>> getCarburant(){
        List<Carburant> carburants = carburantRepo.findAll();
        return ResponseEntity.ok(carburants);
    }

    @PostMapping("/createCarburant")
    public ResponseEntity<Carburant> createCarburant(@RequestBody Carburant carburant){
        Carburant newCarburant = carburantRepo.save(carburant);
        return ResponseEntity.ok(newCarburant);
    }

    @PostMapping("/updateCarburant")
    public ResponseEntity<Carburant> updateCarburant(@RequestBody Carburant carburant){
        carburantRepo.save(carburant);
        return ResponseEntity.ok(carburant);
    }

    @DeleteMapping("/deleteCarburant/{id}")
    public ResponseEntity<Void> deleteCarburant(@PathVariable Integer id) {
        return carburantRepo.findById(id).map(carburant -> {
            carburantRepo.delete(carburant);
            return ResponseEntity.noContent().<Void>build(); // 204 No Content
        }).orElse(ResponseEntity.notFound().build()); // 404 si l'ID n'existe pas
    }
}