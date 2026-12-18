import { TestBed } from '@angular/core/testing';
import { Regla } from './regla';

describe('Regla', () => {
  let service: Regla;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Regla);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
