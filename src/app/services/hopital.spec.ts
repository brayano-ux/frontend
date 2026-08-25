import { TestBed } from '@angular/core/testing';

import { Hopital } from './hopital';

describe('Hopital', () => {
  let service: Hopital;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Hopital);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
