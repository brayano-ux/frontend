import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { HopitalService } from '../../../services/hopital';

@Component({
  selector: 'app-hopital-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './hopital-form.html'
})
export class HopitalFormComponent {
  private fb = inject(FormBuilder);
  private hopitalService = inject(HopitalService);

  messageConfirmation = '';
  messageErreur = '';

  form = this.fb.group({
    nom: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    localisation: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    capacite: [null as number | null, [Validators.required, Validators.min(1), Validators.max(500)]]
  });

  champInvalide(champ: string): boolean {
    const control = this.form.get(champ);
    return !!control && control.invalid && control.touched;
  }

  onSubmit(): void {
    if (this.form.invalid) return;

    this.hopitalService.creer(this.form.value as any).subscribe({
      next: () => {
        this.messageConfirmation = 'Hôpital enregistré avec succès.';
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
