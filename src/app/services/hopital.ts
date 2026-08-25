import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Hopital, HopitalRequest } from '../models/hopital.model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class HopitalService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiUrl}/hopitaux`;

  creer(dto: HopitalRequest): Observable<Hopital> {
    return this.http.post<Hopital>(this.baseUrl, dto);
  }

  listerTous(): Observable<Hopital[]> {
    return this.http.get<Hopital[]>(this.baseUrl);
  }

  recupererParId(id: number): Observable<Hopital> {
    return this.http.get<Hopital>(`${this.baseUrl}/${id}`);
  }

  hopitauxDisponibles(patientId: number): Observable<Hopital[]> {
    return this.http.get<Hopital[]>(`${this.baseUrl}/disponibles/${patientId}`);
  }
}
