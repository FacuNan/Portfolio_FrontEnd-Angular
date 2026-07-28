import { Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Educacion } from '../models/educacion.model';
import { Injectable } from '@angular/core';

@Injectable({providedIn: 'root'})
export class EducacionService{

    private apiUrl = 'http://localhost:8000/api/educacion/'
    
    constructor(private http:HttpClient){}

    getEducacion():Observable<Educacion[]>{
        return this.http.get<Educacion[]>(this.apiUrl)

    }

    getEducacionId(id:number):Observable<Educacion>{
        return this.http.get<Educacion>(`${this.apiUrl}${id}/`)
    }

    createEducacion(educacion: Educacion):Observable<Educacion>{
        return this.http.post<Educacion>(this.apiUrl, educacion)
    }

    updateEducacion(id: number, educacion: Educacion): Observable<Educacion>{
        return this.http.put<Educacion>(`${this.apiUrl}${id}/`, educacion)
    }

    deleteEducacion(id: number): Observable<Educacion>{
        return this.http.delete<Educacion>(`${this.apiUrl}${id}/`)
    }
}
