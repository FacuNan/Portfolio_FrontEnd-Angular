import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditarExperiencia } from './editar-experiencia';

describe('EditarExperiencia', () => {
  let component: EditarExperiencia;
  let fixture: ComponentFixture<EditarExperiencia>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditarExperiencia],
    }).compileComponents();

    fixture = TestBed.createComponent(EditarExperiencia);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
