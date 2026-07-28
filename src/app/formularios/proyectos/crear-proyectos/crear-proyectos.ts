import { Component, SimpleChanges } from '@angular/core';
import { ProyectosService } from '../../../services/proyectos';
import { Output, EventEmitter, Input, OnChanges } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Proyecto } from '../../../models/proyectos.model';
@Component({
  selector: 'app-crear-proyectos',
  imports: [ReactiveFormsModule],
  templateUrl: './crear-proyectos.html',
  styleUrl: './crear-proyectos.css',
})
export class CrearProyectos implements OnChanges {
  @Input() proyecto: Proyecto | null = null;
  @Output() cerrar = new EventEmitter<void>();

  formulario: FormGroup = new FormGroup({});

  constructor(private fb: FormBuilder, private proyectoService: ProyectosService) {
    this.formulario = this.fb.group({
      nombre: [''],
      descripcion: [''],
      imagen: [null],
      github_url: [''],
      demo_url: [''],
      fecha_inicio: [''],
      fecha_finalizacion: [''],
      publicado: [false],
      destacado: [false]
    })

  }

  ngOnChanges(changes: SimpleChanges): void {
    if (this.proyecto) {
      this.formulario.patchValue({
        nombre: this.proyecto.nombre,
        descripcion: this.proyecto.descripcion,
        github_url: this.proyecto.github_url,
        demo_url: this.proyecto.demo_url,
        fecha_inicio: this.proyecto.fecha_inicio,
        fecha_finalizacion: this.proyecto.fecha_finalizacion,
        publicado: this.proyecto.publicado,
        destacado: this.proyecto.destacado,
        creado: this.proyecto.creado,
        actualizado: this.proyecto.actualizado,
        imagen: this.proyecto.imagen
      });
    }
  }


  save() {
    if (this.proyecto) {
      this.proyectoService.upDateProyect(this.proyecto.id, this.formulario.value).subscribe({
        next: (data) => {
          console.log('El proyecto se actualizo con éxito', data);
          this.cerrar.emit();
        },
        error: (err) => {
          console.log('Error al actualizar el proyecto', err)
        }

      })

    } else {
      this.proyectoService.createProyectos(this.formulario.value).subscribe({
        next: (data) => {
          console.log('Proyecto Creado', data)
          this.cerrar.emit();

        },
        error: (error) => {
          console.error('Error al crear proyecto', error)
        }
      });
    }
  }



  cancelar() {
    this.cerrar.emit();
  }



}



