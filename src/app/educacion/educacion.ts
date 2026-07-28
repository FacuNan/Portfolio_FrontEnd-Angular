import { Component, OnInit } from '@angular/core';
import { EducacionService } from '../services/educacion';
import { Educacion } from '../models/educacion.model';
import { ChangeDetectorRef } from '@angular/core';

@Component({
  selector: 'app-educacion',
  templateUrl: './educacion.html',
  styleUrls: ['./educacion.css'],
})
export class EducacionComponent implements OnInit {
  constructor(private educacionService: EducacionService, private cdr: ChangeDetectorRef) { }

  educaciones: Educacion[] = []

  ngOnInit(): void {
    this.cargarEducacion();
  }


  cargarEducacion() {
    this.educacionService.getEducacion().subscribe(data => {
      this.educaciones = data;
      this.cdr.detectChanges();

    });

  }

  eliminarEducacion(id: number): void{

    if(!confirm('¿Seguro que queres eliminar la educación?')){
      return;
    }

    this.educacionService.deleteEducacion(id).subscribe({
      next:() =>{
        this.cargarEducacion();
        console.log('Educacion eliminada')
        
      }
    })
  }
}
