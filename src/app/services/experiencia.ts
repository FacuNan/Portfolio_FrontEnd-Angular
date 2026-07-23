import { Service } from '@angular/core';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Experiencia } from '../models/experiencia.model';
import { Observable } from 'rxjs';


@Injectable({providedIn : 'root'})
export class ExperienciaService {

    private apiUrl = 'http://localhost:8000/api/experiencia'
    constructor(private http:HttpClient){}

    getExperiencia(): Observable<Experiencia[]>{
        return this.http.get<Experiencia[]>(this.apiUrl)

    }

    
}
