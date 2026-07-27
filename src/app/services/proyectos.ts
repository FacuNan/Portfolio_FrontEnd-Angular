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

}
