import { Service } from '@angular/core';
import{About} from '../models/about.model';
import{Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';



@Injectable({providedIn: 'root'})
export class AboutService{
    private apiUrl = 'http://localhost:8000/api/sobre_mi/';

    constructor(private http:HttpClient){}

    getAboutService(): Observable<About[]>{
        return this.http.get<About[]>(this.apiUrl)
    }
    
}
