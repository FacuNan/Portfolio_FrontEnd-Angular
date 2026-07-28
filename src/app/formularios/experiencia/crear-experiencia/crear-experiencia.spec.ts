import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CrearExperiencia } from './crear-experiencia';

describe('CrearExperiencia', () => {
  let component: CrearExperiencia;
  let fixture: ComponentFixture<CrearExperiencia>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CrearExperiencia],
    }).compileComponents();

    fixture = TestBed.createComponent(CrearExperiencia);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
