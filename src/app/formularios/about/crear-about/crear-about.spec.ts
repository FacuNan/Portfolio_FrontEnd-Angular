import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CrearAbout } from './crear-about';

describe('CrearAbout', () => {
  let component: CrearAbout;
  let fixture: ComponentFixture<CrearAbout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CrearAbout],
    }).compileComponents();

    fixture = TestBed.createComponent(CrearAbout);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
