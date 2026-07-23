import { Service } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Educacion } from '../models/educacion.model';
import { Injectable } from '@angular/core';

@Injectable({providedIn: 'root'})
export class EducacionService{

    private apiUrl = 'http://localhost:8000/api/educacion'
    
    constructor(private http:HttpClient){}

    getEducacion ():Observable<Educacion[]>{
        return this.http.get<Educacion[]>(this.apiUrl)

    }
}
