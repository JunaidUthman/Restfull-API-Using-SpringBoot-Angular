import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StationService, Station, HistoCarb } from '../services/station.service';
import { CarburantService, Carburant } from '../services/carburant.service';
import { FormStationComponent } from '../form-station/form-station.component';
import { FormAchatComponent } from '../form-achat/form-achat.component';

@Component({
  selector: 'app-stations',
  imports: [CommonModule, FormStationComponent, FormAchatComponent],
  templateUrl: './stations.component.html',
  styleUrl: './stations.component.css'
})
export class StationsComponent implements OnInit {
  stations: Station[] = [];
  carburants: Carburant[] = [];
  showForm = false;
  showAchatForm = false;
  editingStation: Station | null = null;
  selectedStation: Station | null = null;
  achats: HistoCarb[] = [];
  showAchatsTable = false;

  constructor(private stationService: StationService, private carburantService: CarburantService) {}

  ngOnInit(): void {
    this.loadStations();
    this.loadCarburants();
  }

  loadStations(): void {
    this.stationService.getStations().subscribe({
      next: (data) => this.stations = data,
      error: (error) => console.error('Error loading stations:', error)
    });
  }

  loadCarburants(): void {
    this.carburantService.getCarburants().subscribe({
      next: (data) => this.carburants = data,
      error: (error) => console.error('Error loading carburants:', error)
    });
  }

  openCreateForm(): void {
    this.editingStation = null;
    this.showForm = true;
  }

  openEditForm(station: Station): void {
    this.editingStation = station;
    this.showForm = true;
  }

  closeForm(): void {
    this.showForm = false;
    this.editingStation = null;
  }

  onStationSaved(): void {
    this.closeForm();
    this.loadStations();
  }

  openAchatForm(station: Station): void {
    console.log("hello");
    this.selectedStation = station;
    this.showAchatForm = true;
  }

  viewAchats(station: Station): void {
    this.stationService.getAchatsByStation(station.id!).subscribe({
      next: (data) => {
        this.achats = data;
        this.showAchatsTable = true;
      },
      error: (error) => console.error('Error loading achats:', error)
    });
  }

  closeAchatsTable(): void {
    this.showAchatsTable = false;
    this.achats = [];
  }

  closeAchatForm(): void {
    this.showAchatForm = false;
    this.selectedStation = null;
  }

  onAchatSaved(): void {
    this.closeAchatForm();
    // Optionally refresh data or show success message
  }

  deleteStation(id: number): void {
    if (confirm('Are you sure you want to delete this station?')) {
      this.stationService.deleteStation(id).subscribe({
        next: () => this.loadStations(),
        error: (error) => console.error('Error deleting station:', error)
      });
    }
  }
}
