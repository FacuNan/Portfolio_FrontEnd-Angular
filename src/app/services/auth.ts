import { Injectable } from "@angular/core";
import { Observable } from "rxjs";
import { LoginRequest } from "../models/login-request";
import { LoginResponse } from "../models/login-response";
import { HttpClient } from "@angular/common/http";


@Injectable({providedIn: 'root'})
export class AuthService {

    constructor(private http: HttpClient){}
    private apiUrl = 'http://localhost:8000/api/token/';

    login(credenciales: LoginRequest): Observable<LoginResponse>{
       return this.http.post<LoginResponse>(this.apiUrl, credenciales)
    }

    saveToken(response: LoginResponse): void{
        localStorage.setItem('access_token', response.access);
        localStorage.setItem('refresh_token', response.refresh)

    }

}
