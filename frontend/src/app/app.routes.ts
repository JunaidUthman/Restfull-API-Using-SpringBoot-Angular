import { Routes } from '@angular/router';
import { StationsComponent } from './stations/stations.component';
import { CarburantsComponent } from './carburants/carburants.component';

export const routes: Routes = [
  { path: 'stations', component: StationsComponent },
  { path: 'carburants', component: CarburantsComponent },
  { path: '', redirectTo: '/stations', pathMatch: 'full' }
];
