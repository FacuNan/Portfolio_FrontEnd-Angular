import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CrearEducacion } from '../../formularios/educacion/crear-educacion/crear-educacion';
import { EducacionService } from '../../services/educacion';
import { Educacion } from '../../models/educacion.model';

@Component({
  selector: 'app-educacion',
  imports: [CrearEducacion],
  templateUrl: './educacion.html',
  styleUrl: './educacion.css',
})
export class EducacionDashboard implements OnInit {

  educaciones: Educacion[] = [];

  modal = false;

  educacionSeleccionada: Educacion|null = null;

  constructor(
    private educacionService: EducacionService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.cargarEducaciones();
  }


  cargarEducaciones(): void {

    this.educacionService.getEducacion().subscribe({

      next: (data) => {

        console.log('Educaciones recibidas:', data);

        this.educaciones = data;

        this.cdr.detectChanges();

      },

      error: (err) => {

        console.error(
          'No se pudo cargar las educaciones',
          err
        );

      }

    });

  }


  eliminarEducacion(id: number): void {

    if (!confirm('¿Estás seguro que querés eliminar la educación?')) {
      return;
    }

    this.educacionService.deleteEducacion(id).subscribe({

      next: () => {

        console.log('La educación fue eliminada');

        // Volvemos a consultar la API
        this.cargarEducaciones();

      },

      error: (err) => {

        console.error(
          'La educación no pudo ser eliminada',
          err
        );

      }

    });

  }

  actualizarEducacion(educacion:Educacion):void{
    this.educacionSeleccionada = educacion;
    this.modal = true;

  }


  abrirModal(): void {

    this.modal = true;

  }


  cerrarModal(): void {

    this.modal = false;

    // Actualizamos la tabla después de crear
    this.cargarEducaciones();

  }

}


