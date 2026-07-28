import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { ExperienciaService } from '../../../services/experiencia';
import { Output, EventEmitter } from '@angular/core';
@Component({
  selector: 'app-crear-experiencia',
  imports: [ReactiveFormsModule],
  templateUrl: './crear-experiencia.html',
  styleUrl: './crear-experiencia.css',
})
export class CrearExperiencia {

  @Output() cerrar = new EventEmitter<void>();

  formulario: FormGroup = new FormGroup({});

  constructor(private fb: FormBuilder,private experienciaService: ExperienciaService ){
    this.formulario = this.fb.group({
      empresa: [''],
      puesto: [''],
      fecha_inicio: [''],
      fecha_finalizacion: ['']
    })
  }

  crear(){
    this.experienciaService.createExperiencia(this.formulario.value).subscribe({
      next: (data)=>{
        console.log('Experiencia creada', data);
        this.cerrar.emit();
      },
      error: (error) =>{

        console.error('Se produjo un error al crear la experiencia', error)

      }
    });
  }


  cancelar(){
    this.cerrar.emit();
  }




}
