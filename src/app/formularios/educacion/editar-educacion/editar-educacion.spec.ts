import { ComponentFixture, TestBed } from '@angular/core/testing';

import { EditarEducacion } from './editar-educacion';

describe('EditarEducacion', () => {
  let component: EditarEducacion;
  let fixture: ComponentFixture<EditarEducacion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EditarEducacion],
    }).compileComponents();

    fixture = TestBed.createComponent(EditarEducacion);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
