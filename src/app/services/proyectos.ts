import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Proyecto } from '../models/proyectos.model';



@Injectable({ providedIn: 'root' })
export class ProyectosService {

    private apiUrl = 'http://localhost:8000/api/proyectos/';

    constructor(private http:HttpClient) { }


    getProyectosService(): Observable<Proyecto[]> {
        return this.http.get<Proyecto[]>(this.apiUrl);
    }

    createProyectos(proyecto: Proyecto): Observable<Proyecto>{
        return this.http.post<Proyecto>(this.apiUrl, proyecto)
    }

    upDateProyect(id: number, proyecto: Proyecto): Observable<Proyecto>{
        return this.http.put<Proyecto>(`${this.apiUrl}${id}/`, proyecto)
    }

    deleteProyect(id: number): Observable<Proyecto>{
        return this.http.delete<Proyecto>(`${this.apiUrl}${id}/`)
    }

    getProyectId(id:number):Observable<Proyecto>{
        return this.http.get<Proyecto>(`${this.apiUrl}${id}/`)

    }

}
