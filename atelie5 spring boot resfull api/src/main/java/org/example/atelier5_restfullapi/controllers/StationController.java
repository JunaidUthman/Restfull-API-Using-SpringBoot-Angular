package org.example.atelier5_restfullapi.controllers;


import org.example.atelier5_restfullapi.Repostories.CarburantRepo;
import org.example.atelier5_restfullapi.Repostories.HistoCarbRepo;
import org.example.atelier5_restfullapi.Repostories.StationRepo;
import org.example.atelier5_restfullapi.entities.Carburant;
import org.example.atelier5_restfullapi.entities.HistoCarb;
import org.example.atelier5_restfullapi.entities.Station;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.List;

@RestController
@RequestMapping("/stations")
public class StationController {

    StationRepo  stationRepo;
    CarburantRepo carburantRepo;
    HistoCarbRepo  histoCarbRepo;

    public StationController(StationRepo stationRepo , CarburantRepo carburantRepo,HistoCarbRepo  histoCarbRepo) {
        this.stationRepo = stationRepo;
        this.carburantRepo = carburantRepo;
        this.histoCarbRepo = histoCarbRepo;
    }


    @GetMapping("/getStation")
    public ResponseEntity<List<Station>> getStation(){

        List<Station> stations = stationRepo.findAll();

        return ResponseEntity.ok(stations);
    }

    @PostMapping("/createStation")
    public ResponseEntity<Station> createStation(@RequestBody Station station){
        Station newStation = stationRepo.save(station);
        return ResponseEntity.ok(newStation);
    }

    @PostMapping("/updateStation/{id_station}")
    public ResponseEntity<Station> updateStation(@RequestBody Station station, @PathVariable Integer id_station) {

        Station oldStation = stationRepo.findById(id_station)
                .orElseThrow(() -> new RuntimeException("Station not found"));

        oldStation.setNom(station.getNom());
        oldStation.setVille(station.getVille());
        oldStation.setAdress(station.getAdress());

        stationRepo.save(oldStation);  // sauvegarder l'entité existante mise à jour

        return ResponseEntity.ok(oldStation);
    }


    @DeleteMapping("/deleteStation/{id}")
    public ResponseEntity<Void> deleteStation(@PathVariable Integer id) {
        return stationRepo.findById(id).map(station -> {
            stationRepo.delete(station);
            return ResponseEntity.noContent().<Void>build(); // 204 No Content
        }).orElse(ResponseEntity.notFound().build()); // 404 si l'ID n'existe pas
    }

    @PostMapping("/ajouterCarburant/{id_station}/{id_carburant}")
    public ResponseEntity<HistoCarb> ajouterCarburant(@PathVariable Integer id_station, @PathVariable Integer id_carburant, @RequestBody HistoCarb histoCarb){
        Station station = stationRepo.findById(id_station)
                .orElseThrow(() -> new RuntimeException("Station not found"));

        Carburant carburant = carburantRepo.findById(id_carburant)
                .orElseThrow(() -> new RuntimeException("Carburant not found"));

        histoCarb.setStation(station);
        histoCarb.setCarburant(carburant);

        HistoCarb saved = this.histoCarbRepo.save(histoCarb);
        return ResponseEntity.ok(saved);

    }

    @GetMapping("/getAchats/{id_station}")
    public ResponseEntity<List<HistoCarb>> getAchatsByStation(@PathVariable Integer id_station){
        Station station = stationRepo.findById(id_station)
                .orElseThrow(() -> new RuntimeException("Station not found"));

        List<HistoCarb> achats = histoCarbRepo.findByStation(station);
        return ResponseEntity.ok(achats);
    }





}
