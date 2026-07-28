import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CrearEducacion } from './crear-educacion';

describe('CrearEducacion', () => {
  let component: CrearEducacion;
  let fixture: ComponentFixture<CrearEducacion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CrearEducacion],
    }).compileComponents();

    fixture = TestBed.createComponent(CrearEducacion);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
