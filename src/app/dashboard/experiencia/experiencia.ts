import { Component, OnInit } from '@angular/core';
import { ExperienciaService } from '../../services/experiencia';
import { ChangeDetectorRef } from '@angular/core';
import { Experiencia } from '../../models/experiencia.model';
import { CrearExperiencia } from '../../formularios/experiencia/crear-experiencia/crear-experiencia';

@Component({
  selector: 'app-experiencia',
  imports: [CrearExperiencia],
  templateUrl: './experiencia.html',
  styleUrl: './experiencia.css',
})
export class ExperienciaComponent implements OnInit {

  experiencias: Experiencia[] = [];
  constructor(private experieciaService: ExperienciaService, private cdr: ChangeDetectorRef){}

  ngOnInit(): void {
    this.cargarExperiencias();

  }

  cargarExperiencias(){
    this.experieciaService.getExperiencia().subscribe({
      next: (data)=>{
        this.experiencias = data
      },
      error:(error)=>{
        console.error('Se produjo un error al cargar las experiencias', error);
      }
    })
  }


  eliminarExperiencia(id: number): void{
    if(!confirm){
      return;
    }

    this.experieciaService.deleteExperiencia(id).subscribe({
      next: ()=>{
        console.log('Experiencia Eliminada')
        this.cargarExperiencias();

      },
      error: (error)=>{
        console.error('Se produjo un error al eliminar la experiencia', error);
      }
    })
  }

}
