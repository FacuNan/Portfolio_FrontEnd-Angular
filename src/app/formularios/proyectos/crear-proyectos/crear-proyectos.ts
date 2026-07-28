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

  formulario : FormGroup = new FormGroup({});

  constructor(private fb : FormBuilder, private proyectoService: ProyectosService){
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


    save(){
      this.proyectoService.createProyectos(this.formulario.value).subscribe({
        next:(data)=>{
          console.log('Proyecto Creado', data)
          this.cerrar.emit();

        },
        error:(error)=>{
          console.error('Error al crear proyecto', error)
        }
      });
    }

    ngOnChanges(changes: SimpleChanges): void {
      if(this.proyecto){
        this.formulario.patchValue({
          nombre: this.proyecto.nombre,
          
        })
      }
    }


    cancelar(){
      this.cerrar.emit();
    }



  }








 


