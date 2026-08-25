import { Component, inject, OnInit } from '@angular/core';
import { RendezVousService } from '../../services/rendez-vous';
import { Statistiques } from '../../models/rendez-vous.model';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  templateUrl: './dashboard.html'
})
export class DashboardComponent implements OnInit {
  private rendezVousService = inject(RendezVousService);
  stats: Statistiques | null = null;

  ngOnInit(): void {
    this.rendezVousService.getStatistiques().subscribe(s => this.stats = s);
  }
}
