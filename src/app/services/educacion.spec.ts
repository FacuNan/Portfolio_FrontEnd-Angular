import { TestBed } from '@angular/core/testing';

import { Educacion } from './educacion';

describe('Educacion', () => {
  let service: Educacion;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Educacion);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
