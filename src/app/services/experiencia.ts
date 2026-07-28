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

    getExperenciaId(id: number): Observable<Experiencia>{
        return this.http.get<Experiencia>(`${this.apiUrl}${id}/`)  
     }


    createExperiencia(experiencia: Experiencia): Observable<Experiencia>{
        return this.http.post<Experiencia>(this.apiUrl, experiencia);
    }

    updateExperiencia(id: number, experiencia: Experiencia): Observable<Experiencia>{
        return this.http.put<Experiencia>(`${this.apiUrl}${id}/`, experiencia)
    }

    deleteExperiencia(id:number): Observable<Experiencia>{
        return this.http.delete<Experiencia>(`${this.apiUrl}${id}/`)
    }

    
}
