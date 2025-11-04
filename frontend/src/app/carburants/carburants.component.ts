import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CarburantService, Carburant } from '../services/carburant.service';
import { FormCarburantsComponent } from '../form-carburants/form-carburants.component';

@Component({
  selector: 'app-carburants',
  imports: [CommonModule, FormCarburantsComponent],
  templateUrl: './carburants.component.html',
  styleUrl: './carburants.component.css'
})
export class CarburantsComponent implements OnInit {
  carburants: Carburant[] = [];
  showForm = false;
  editingCarburant: Carburant | null = null;

  constructor(private carburantService: CarburantService) {}

  ngOnInit(): void {
    this.loadCarburants();
  }

  loadCarburants(): void {
    this.carburantService.getCarburants().subscribe({
      next: (data) => this.carburants = data,
      error: (error) => console.error('Error loading carburants:', error)
    });
  }

  openCreateForm(): void {
    this.editingCarburant = null;
    this.showForm = true;
  }

  openEditForm(carburant: Carburant): void {
    this.editingCarburant = carburant;
    this.showForm = true;
  }

  closeForm(): void {
    this.showForm = false;
    this.editingCarburant = null;
  }

  onCarburantSaved(): void {
    this.closeForm();
    this.loadCarburants();
  }

  deleteCarburant(id: number): void {
    if (confirm('Are you sure you want to delete this carburant?')) {
      this.carburantService.deleteCarburant(id).subscribe({
        next: () => this.loadCarburants(),
        error: (error) => console.error('Error deleting carburant:', error)
      });
    }
  }
}
