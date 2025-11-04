import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StationService, Station } from '../services/station.service';

@Component({
  selector: 'app-form-station',
  imports: [CommonModule, FormsModule],
  templateUrl: './form-station.component.html',
  styleUrl: './form-station.component.css'
})
export class FormStationComponent implements OnInit {
  @Input() station: Station | null = null;
  @Output() stationSaved = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();

  formStation: Station = { nom: '', adress: '', ville: '' };

  constructor(private stationService: StationService) {}

  ngOnInit(): void {
    if (this.station) {
      this.formStation = { ...this.station };
    }
  }

  onSubmit(): void {
    if (this.station) {
      // Update existing station
      this.stationService.updateStation(this.station.id!, this.formStation).subscribe({
        next: () => this.stationSaved.emit(),
        error: (error) => console.error('Error updating station:', error)
      });
    } else {
      // Create new station
      this.stationService.createStation(this.formStation).subscribe({
        next: () => this.stationSaved.emit(),
        error: (error) => console.error('Error creating station:', error)
      });
    }
  }

  onCancel(): void {
    this.cancel.emit();
  }
}
