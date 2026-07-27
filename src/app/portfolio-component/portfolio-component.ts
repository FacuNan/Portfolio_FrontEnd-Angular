import { Component } from '@angular/core';
import { Navbar } from '../navbar/navbar';
import { Hero } from '../hero/hero';
import { Footer } from '../footer/footer';
import { ExperienciaComponent } from '../experiencia/experiencia';
import { EducacionComponent } from '../educacion/educacion';
import { AboutComponent } from '../about/about';
import { ProyectosComponent } from '../proyectos/proyectos';




@Component({
  selector: 'app-portfolio-component',
  imports: [Navbar, Hero, AboutComponent, ExperienciaComponent, EducacionComponent, ProyectosComponent, Footer],
  templateUrl: './portfolio-component.html',
  styleUrl: './portfolio-component.css',
})
export class PortfolioComponent {

}
