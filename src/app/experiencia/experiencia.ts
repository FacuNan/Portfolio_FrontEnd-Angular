import { Component, OnInit } from '@angular/core';
import { Experiencia } from '../models/experiencia.model';
import { ExperienciaService } from '../services/experiencia';


@Component({
  selector: 'app-experiencia',
  imports: [],
  templateUrl: './experiencia.html',
  styleUrls: ['./experiencia.css'],
})
export class ExperienciaComponent implements OnInit {
  constructor(private experienciaService: ExperienciaService) {}
  experiencias: Experiencia[] = []
  ngOnInit(): void {
    this.experienciaService.getExperiencia().subscribe(data =>{
      this.experiencias = data;
    });

  }
}
