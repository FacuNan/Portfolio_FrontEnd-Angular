import { Component, SimpleChanges } from '@angular/core';
import { FormGroup, FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { Output, EventEmitter, Input, OnChanges } from '@angular/core';
import { EducacionService } from '../../../services/educacion';
import { Educacion } from '../../../models/educacion.model';
@Component({
  selector: 'app-crear-educacion',
  imports: [ReactiveFormsModule],
  templateUrl: './crear-educacion.html',
  styleUrl: './crear-educacion.css',
})
export class CrearEducacion implements OnChanges {

  @Output() cerrar = new EventEmitter();
  @Input() educacion: Educacion | null = null;

  formulario: FormGroup = new FormGroup({});

  constructor(private fb: FormBuilder, private educacionService: EducacionService) {

    this.formulario = this.fb.group({
      institucion: [''],
      titulo: [''],
      descripcion: [''],
      fecha_inicio: [''],
      fecha_finalizacion: ['']
    })
  }

  ngOnChanges(changes: SimpleChanges): void {
    if (this.educacion) {
      this.formulario.patchValue({
        institucion: this.educacion.institucion,
        titulo: this.educacion.titulo,
        descripcion: this.educacion.descripcion,
        fecha_inicio: this.educacion.fecha_inicio,
        fecha_finalizacion: this.educacion.fecha_finalizacion
      })
    }

  }


  save() {

    if (this.educacion) {
      this.educacionService.updateEducacion(this.educacion.id, this.formulario.value).subscribe({
        next:(data) =>{
          console.log('Se a actualizado al educación correctamente', data);
          this.cerrar.emit();
        },
        error(err) {
          console.error('Se produjo un error al actualizar la educación', err)
        },
      })

    } else {
      this.educacionService.createEducacion(this.formulario.value).subscribe({
        next: (data) => {
          console.log('La educación se creo correctamente', data);
          this.cerrar.emit();
        },
        error: (error) => {
          console.error('STATUS:', error.status);
          console.error(
            'ERROR DE DJANGO:',
            JSON.stringify(error.error, null))
        }
      })
    }
  }

  cancelar() {
    this.cerrar.emit();
  }

}
