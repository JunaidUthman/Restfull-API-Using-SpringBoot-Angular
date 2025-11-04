import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Carburant } from './carburant.service';

export interface Station {
  id?: number;
  nom: string;
  adress: string;
  ville: string;
}

export interface HistoCarb {
  id?: number;
  date: Date;
  prix: number;
  station?: Station;
  carburant?: Carburant;
}

@Injectable({
  providedIn: 'root'
})
export class StationService {
  private apiUrl = 'http://localhost:8080/stations';

  constructor(private http: HttpClient) { }

  getStations(): Observable<Station[]> {
    return this.http.get<Station[]>(this.apiUrl+"/getStation");
  }

  createStation(station: Station): Observable<Station> {
    return this.http.post<Station>(this.apiUrl+"/createStation", station);
  }

  updateStation(id: number, station: Station): Observable<Station> {
    return this.http.post<Station>(`${this.apiUrl}/updateStation/${id}`, station);
  }

  deleteStation(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/deleteStation/${id}`);
  }

  effectuerAchat(idStation: number, idCarburant: number, histoCarb: HistoCarb): Observable<HistoCarb> {
    return this.http.post<HistoCarb>(`${this.apiUrl}/ajouterCarburant/${idStation}/${idCarburant}`, histoCarb);
  }

  getAchatsByStation(idStation: number): Observable<HistoCarb[]> {
    return this.http.get<HistoCarb[]>(`${this.apiUrl}/getAchats/${idStation}`);
  }
}
