import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { RendezVous, RendezVousRequest, Statistiques } from '../models/rendez-vous.model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class RendezVousService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiUrl}/rendezvous`;

  creer(dto: RendezVousRequest): Observable<RendezVous> {
    return this.http.post<RendezVous>(this.baseUrl, dto);
  }

  listerTous(): Observable<RendezVous[]> {
    return this.http.get<RendezVous[]>(this.baseUrl);
  }

  modifier(id: number, dto: RendezVousRequest): Observable<RendezVous> {
    return this.http.put<RendezVous>(`${this.baseUrl}/${id}`, dto);
  }

  annuler(id: number): Observable<RendezVous> {
    return this.http.put<RendezVous>(`${this.baseUrl}/${id}/annuler`, {});
  }

  getStatistiques(): Observable<Statistiques> {
    return this.http.get<Statistiques>(`${this.baseUrl}/statistiques`);
  }
}
