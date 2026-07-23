import { Component, OnInit } from '@angular/core';
import { ProyectosService } from '../services/proyectos';
import { Proyecto } from '../models/proyectos.model';


@Component({
  selector: 'app-proyectos',
  imports: [],
  templateUrl: './proyectos.html',
  styleUrl: './proyectos.css',
})
export class ProyectosComponent implements OnInit{

  constructor (private proyectoService: ProyectosService){}

  proyectos: Proyecto[] = []

  ngOnInit():void{
    this.proyectoService.getProyectosService().subscribe(data =>{
      this.proyectos = data;
    });

  } 
}
