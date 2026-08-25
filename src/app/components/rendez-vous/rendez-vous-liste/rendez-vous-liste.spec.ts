import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RendezVousListe } from './rendez-vous-liste';

describe('RendezVousListe', () => {
  let component: RendezVousListe;
  let fixture: ComponentFixture<RendezVousListe>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RendezVousListe],
    }).compileComponents();

    fixture = TestBed.createComponent(RendezVousListe);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
