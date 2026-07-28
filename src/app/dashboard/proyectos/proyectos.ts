import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { ProyectosService } from '../../services/proyectos';
import { Proyecto } from '../../models/proyectos.model';
import { CrearProyectos } from '../../formularios/proyectos/crear-proyectos/crear-proyectos';

@Component({
  selector: 'app-proyectos',
  imports: [CrearProyectos],
  templateUrl: './proyectos.html',
  styleUrl: './proyectos.css',
})
export class Proyectos implements OnInit {

  proyectos: Proyecto[] = [];
  modal = false;

  proyectoSeleccionado: Proyecto|null = null;

  constructor(
    private proyectosService: ProyectosService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.cargarProyectos();
  }

  cargarProyectos(): void {
    this.proyectosService.getProyectosService().subscribe({
      next: (data) => {
    
        this.proyectos = data;

        // Actualizamos la vista cuando ya llegaron los datos
        this.cdr.detectChanges();
      },
      error: (error) => {
        console.error('Error al cargar proyectos:', error);
      }
    });
  }

  eliminarProyecto(id: number){
    if(!confirm('¿Seguro que quieres eliminar el proyecto?') ){
      return;
    }

    this.proyectosService.deleteProyect(id).subscribe({
      next:() =>{
        this.cargarProyectos()
        console.log('Proyecto eliminado')
      
      },
      error:(error)=>{
        console.error('Error al eliminar el proyecto', error);

      }
    })
  }


  editarProyectos(proyecto: Proyecto):void{

    this.proyectoSeleccionado = proyecto;
    this.modal = true;

    
  }


  

  abrirModal(): void {
    this.modal = true;
  }

  cerrarModal(): void {
    this.modal = false;
    this.cargarProyectos();
  }
}

