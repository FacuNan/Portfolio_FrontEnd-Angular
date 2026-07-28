import { Component, OnInit } from '@angular/core';
import { Experiencia } from '../models/experiencia.model';
import { ExperienciaService } from '../services/experiencia';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-experiencia',
  imports: [],
  templateUrl: './experiencia.html',
  styleUrls: ['./experiencia.css'],
})
export class ExperienciaComponent implements OnInit {
  constructor(private experienciaService: ExperienciaService, private cdr : ChangeDetectorRef) {}
  experiencias: Experiencia[] = []
  ngOnInit(): void {
    this.experienciaService.getExperiencia().subscribe(data =>{
      this.experiencias = data;
      this.cdr.detectChanges();
    });

  }
}
