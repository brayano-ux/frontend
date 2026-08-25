import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Patient, PatientRequest } from '../models/patient.model';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class PatientService {
  private http = inject(HttpClient);
  private baseUrl = `${environment.apiUrl}/patients`;

  creer(dto: PatientRequest): Observable<Patient> {
    return this.http.post<Patient>(this.baseUrl, dto);
  }
  // creer(dto: PatientRequest): Observable<Patient>{
  //   return  this.http.post<Patient>(this.baseUrl,dto);
  // }

  listerTous(): Observable<Patient[]> {
    return this.http.get<Patient[]>(this.baseUrl);
  }

  recupererParId(id: number): Observable<Patient> {
    return this.http.get<Patient>(`${this.baseUrl}/${id}`);
  }
}
