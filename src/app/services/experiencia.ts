import { Service } from '@angular/core';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Experiencia } from '../models/experiencia.model';
import { Observable } from 'rxjs';
import { OnInit } from '@angular/core';


@Injectable({providedIn : 'root'})
export class ExperienciaService implements OnInit {

    private apiUrl = 'http://localhost:8000/api/experiencia/'
    constructor(private http:HttpClient){}

    ngOnInit(): void {
        this.getExperiencia();
    }

    getExperiencia(): Observable<Experiencia[]>{
        return this.http.get<Experiencia[]>(this.apiUrl)

    }

    
}
