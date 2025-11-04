import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { CarburantService, Carburant } from '../services/carburant.service';

@Component({
  selector: 'app-form-carburants',
  imports: [CommonModule, FormsModule],
  templateUrl: './form-carburants.component.html',
  styleUrl: './form-carburants.component.css'
})
export class FormCarburantsComponent implements OnInit {
  @Input() carburant: Carburant | null = null;
  @Output() carburantSaved = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();

  formCarburant: Carburant = { nom: '', description: '' };

  constructor(private carburantService: CarburantService) {}

  ngOnInit(): void {
    if (this.carburant) {
      this.formCarburant = { ...this.carburant };
    }
  }

  onSubmit(): void {
    if (this.carburant) {
      // Update existing carburant
      this.carburantService.updateCarburant(this.formCarburant).subscribe({
        next: () => this.carburantSaved.emit(),
        error: (error) => console.error('Error updating carburant:', error)
      });
    } else {
      // Create new carburant
      this.carburantService.createCarburant(this.formCarburant).subscribe({
        next: () => this.carburantSaved.emit(),
        error: (error) => console.error('Error creating carburant:', error)
      });
    }
  }

  onCancel(): void {
    this.cancel.emit();
  }
}
