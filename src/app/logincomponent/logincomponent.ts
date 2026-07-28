import { Component } from '@angular/core';
import { AuthService } from '../services/auth';
import { LoginRequest } from '../models/login-request';
import { LoginResponse } from '../models/login-response';
import { FormsModule } from '@angular/forms';
import { error } from 'console';
import { Router } from '@angular/router';
@Component({
  selector: 'app-logincomponent',
  imports: [FormsModule],
  templateUrl: './logincomponent.html',
  styleUrl: './logincomponent.css',
})


export class Logincomponent {

  username = '';
  password = '';

  constructor(private authService: AuthService, private router: Router){}

  login(): void{

    const credenciales: LoginRequest ={
      username: this.username,
      password: this.password
    }

    this.authService.login(credenciales).subscribe({
      next: (response: LoginResponse)=>{
        this.authService.saveToken(response);
        console.log('Login exitoso');
        this.router.navigate(['/dashboard'])
      },
      error: (error) =>{
        console.error('Error en el login', error)
      }
    });
  }


  volverInicio(event: Event):void{
    event.preventDefault()
    this.router.navigate(['/'])

  }

  




 
}
