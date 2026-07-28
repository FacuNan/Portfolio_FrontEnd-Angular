import { Component, OnInit } from '@angular/core';
import { ProyectosService } from '../services/proyectos';
import { Proyecto } from '../models/proyectos.model';
import { ChangeDetectorRef } from '@angular/core';


@Component({
  selector: 'app-proyectos',
  imports: [],
  templateUrl: './proyectos.html',
  styleUrl: './proyectos.css',
})
export class ProyectosComponent implements OnInit{

  constructor (private proyectoService: ProyectosService, private cdr: ChangeDetectorRef){}

  proyectos: Proyecto[] = []

  ngOnInit():void{
    this.proyectoService.getProyectosService().subscribe(data =>{
      this.proyectos = data;
      console.log(this.proyectos.length)
      this.cdr.detectChanges();
  
    
    });

  } 
}
