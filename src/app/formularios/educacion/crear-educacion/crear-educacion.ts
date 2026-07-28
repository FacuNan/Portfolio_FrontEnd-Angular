import { Component } from '@angular/core';
import { FormGroup, FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Output, EventEmitter } from '@angular/core';
import { EducacionService } from '../../../services/educacion';
@Component({
  selector: 'app-crear-educacion',
  imports: [ReactiveFormsModule],
  templateUrl: './crear-educacion.html',
  styleUrl: './crear-educacion.css',
})
export class CrearEducacion {

@Output() cerrar = new EventEmitter();

formulario: FormGroup = new FormGroup({});

constructor(private fb: FormBuilder, private educacionService: EducacionService){

  this.formulario = this.fb.group({
    institucion:[''],
    titulo:[''],
    descripcion: [''],
    fecha_inicio: [''],
    fecha_finalizacion:['']
  })
}


crear(){
  this.educacionService.createEducacion(this.formulario.value).subscribe({
    next: (data)=>{
      console.log('La educación se creo correctamente', data);
      this.cerrar.emit();
    },
    error: (error) =>{
      console.error('Se produjo un error al crear la educación', error)
    }
  })
}

cancelar(){
  this.cerrar.emit();
}

}
