import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HopitalListe } from './hopital-liste';

describe('HopitalListe', () => {
  let component: HopitalListe;
  let fixture: ComponentFixture<HopitalListe>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HopitalListe],
    }).compileComponents();

    fixture = TestBed.createComponent(HopitalListe);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
