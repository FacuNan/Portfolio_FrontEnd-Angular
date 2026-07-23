import { Component, signal } from '@angular/core';
import { Hero } from "./hero/hero";
import { Navbar } from "./navbar/navbar";
import { AboutComponent } from "./about/about";
import { ExperienciaComponent } from "./experiencia/experiencia";
import { EducacionComponent } from "./educacion/educacion";
import { ProyectosComponent } from "./proyectos/proyectos";
import {Footer} from "./footer/footer";
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Hero, Navbar, AboutComponent, ExperienciaComponent, EducacionComponent, ProyectosComponent, Footer],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('portfolio_Facundo-Front');
}
