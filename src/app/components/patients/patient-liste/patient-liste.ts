import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PatientService } from '../../../services/patient';
import { Patient } from '../../../models/patient.model';

@Component({
  selector: 'app-patient-liste',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './patient-liste.html'
})
export class PatientsListComponent implements OnInit {
  private patientService = inject(PatientService);
  patients: Patient[] = [];

  ngOnInit(): void {
    this.patientService.listerTous().subscribe(p => this.patients = p);
  }
}
