import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HopitalService } from '../../../services/hopital';
import { Hopital } from '../../../models/hopital.model';

@Component({
  selector: 'app-hopital-liste',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hopital-liste.html'
})
export class HopitalListeComponent implements OnInit {
  private hopitalService = inject(HopitalService);
  hopitaux: Hopital[] = [];

  ngOnInit(): void {
    this.hopitalService.listerTous().subscribe(h => this.hopitaux = h);
  }
}
