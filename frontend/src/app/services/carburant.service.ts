import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Carburant {
  id?: number;
  nom: string;
  description: string;
}

@Injectable({
  providedIn: 'root'
})
export class CarburantService {
  private apiUrl = 'http://localhost:8080/carburants'; // Based on controller @RequestMapping

  constructor(private http: HttpClient) { }

  getCarburants(): Observable<Carburant[]> {
    return this.http.get<Carburant[]>(`${this.apiUrl}/getCarburant`);
  }

  createCarburant(carburant: Carburant): Observable<Carburant> {
    return this.http.post<Carburant>(`${this.apiUrl}/createCarburant`, carburant);
  }

  updateCarburant(carburant: Carburant): Observable<Carburant> {
    return this.http.post<Carburant>(`${this.apiUrl}/updateCarburant`, carburant);
  }

  deleteCarburant(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/deleteCarburant/${id}`);
  }
}
