import { Component, Input, Output, EventEmitter, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { StationService, Station, HistoCarb } from '../services/station.service';
import { Carburant } from '../services/carburant.service';

@Component({
  selector: 'app-form-achat',
  imports: [CommonModule, FormsModule],
  templateUrl: './form-achat.component.html',
  styleUrl: './form-achat.component.css'
})
export class FormAchatComponent implements OnInit {
  @Input() station: Station | null = null;
  @Input() carburants: Carburant[] = [];
  @Output() achatSaved = new EventEmitter<void>();
  @Output() cancel = new EventEmitter<void>();

  histoCarb: HistoCarb = { date: new Date(), prix: 0 };
  selectedCarburantId: number | null = null;

  constructor(private stationService: StationService) {}

  ngOnInit(): void {
    // Initialize with current date
    this.histoCarb.date = new Date();
  }

  onSubmit(): void {
    if (this.station && this.selectedCarburantId) {
      this.stationService.effectuerAchat(this.station.id!, this.selectedCarburantId, this.histoCarb).subscribe({
        next: () => this.achatSaved.emit(),
        error: (error) => console.error('Error making purchase:', error)
      });
    }
  }

  onCancel(): void {
    this.cancel.emit();
  }
}
