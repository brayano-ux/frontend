import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { PatientService } from '../../../services/patient';
import { HopitalService } from '../../../services/hopital';
import { RendezVousService } from '../../../services/rendez-vous';
import { Patient } from '../../../models/patient.model';
import { Hopital } from '../../../models/hopital.model';

@Component({
  selector: 'app-rendez-vous-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './rendez-vous-form.html'
})
export class RendezVousFormComponent implements OnInit {
  private fb = inject(FormBuilder);
  private patientService = inject(PatientService);
  private hopitalService = inject(HopitalService);
  private rendezVousService = inject(RendezVousService);
  private router = inject(Router);

  patients: Patient[] = [];
  hopitauxDisponibles: Hopital[] = [];
  messageConfirmation = '';
  messageErreur = '';

  form = this.fb.group({
    patientId: [null as number | null, Validators.required],
    hopitalId: [null as number | null, Validators.required],
    date: ['', Validators.required],
    heure: ['', Validators.required]
  });

  ngOnInit(): void {
    this.patientService.listerTous().subscribe(p => this.patients = p);

    // Dès que le patient change, on recharge dynamiquement les hôpitaux disponibles
    this.form.get('patientId')!.valueChanges.subscribe(patientId => {
      this.hopitauxDisponibles = [];
      this.form.patchValue({ hopitalId: null }, { emitEvent: false });
      if (patientId) {
        this.hopitalService.hopitauxDisponibles(patientId).subscribe({
          next: hopitaux => this.hopitauxDisponibles = hopitaux,
          error: () => this.messageErreur = "Impossible de charger les hôpitaux disponibles."
        });
      }
    });
  }

  champInvalide(champ: string): boolean {
    const control = this.form.get(champ);
    return !!control && control.invalid && control.touched;
  }

  onSubmit(): void {
    if (this.form.invalid) return;

    const dto = this.form.value as any;
    this.rendezVousService.creer(dto).subscribe({
      next: () => {
        this.messageConfirmation = 'Rendez-vous confirmé avec succès.';
        this.messageErreur = '';
        this.form.reset();
        this.hopitauxDisponibles = [];
      },
      error: (err) => {
        this.messageErreur = err.error?.message || "Erreur lors de la prise de rendez-vous.";
        this.messageConfirmation = '';
      }
    });
  }
}
