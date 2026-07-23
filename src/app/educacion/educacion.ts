import { Component, OnInit } from '@angular/core';
import { EducacionService } from '../services/educacion';
import { Educacion } from '../models/educacion.model';

@Component({
  selector: 'app-educacion',
  templateUrl: './educacion.html',
  styleUrls: ['./educacion.css'],
})
export class EducacionComponent implements OnInit {
  constructor(private educacionService: EducacionService) {}

  educaciones: Educacion[] = []

  ngOnInit(): void {

    this.educacionService.getEducacion().subscribe(data =>{
    this.educaciones = data;

    });

  }
}
