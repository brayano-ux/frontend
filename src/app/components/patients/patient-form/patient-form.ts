import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import {PatientService} from '../../../services/patient';

@Component({
  selector: 'app-patient-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './patient-form.html'
})
export class PatientFormComponent {
  private fb = inject(FormBuilder);
  private patientService = inject(PatientService);

  messageConfirmation = '';
  messageErreur = '';
  forme=this.fb.group({
    nom:['',[Validators.required,Validators.minLength(2),Validators.maxLength(100)]],
  })

  form = this.fb.group({
    nom: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    prenom: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    localisation: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]]
  });

  champInvalide(champ: string): boolean {
    const control = this.form.get(champ);
    return !!control && control.invalid && control.touched;
  }

  onSubmit(): void {
    if (this.form.invalid) return;

    this.patientService.creer(this.form.value as any).subscribe({
      next: () => {
        this.messageConfirmation = 'Patient enregistré avec succès.';
        this.messageErreur = '';
        this.form.reset();
      },
      error: (err) => {
        this.messageErreur = err.error?.message || "Erreur lors de l'enregistrement.";
        this.messageConfirmation = '';
      }
    });
  }
}
