import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RendezVousService } from '../../../services/rendez-vous';
import { RendezVous } from '../../../models/rendez-vous.model';

@Component({
  selector: 'app-rendez-vous-liste',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './rendez-vous-liste.html'
})
export class RendezVousListeComponent implements OnInit {
  private rendezVousService = inject(RendezVousService);
  rendezVous: RendezVous[] = [];
  messageErreur = '';

  ngOnInit(): void {
    this.charger();
  }

  charger(): void {
    this.rendezVousService.listerTous().subscribe(r => this.rendezVous = r);
  }

  annuler(id: number): void {
    this.rendezVousService.annuler(id).subscribe({
      next: () => this.charger(), // recharge immédiatement, pas de reload de page
      error: () => this.messageErreur = "Impossible d'annuler ce rendez-vous."
    });
  }
}
