import { Component, signal } from '@angular/core';
import { Hero } from "./hero/hero";
import { Navbar } from "./navbar/navbar";
import { About } from "./about/about";
import { Experiencia } from "./experiencia/experiencia";
import { Educacion } from "./educacion/educacion";
import { Proyectos } from "./proyectos/proyectos";
import {Footer} from "./footer/footer";
@Component({
  selector: 'app-root',
  standalone: true,
  imports: [Hero, Navbar, About, Experiencia, Educacion, Proyectos, Footer],
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected readonly title = signal('portfolio_Facundo-Front');
}
