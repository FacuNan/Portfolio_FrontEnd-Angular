import { Component } from '@angular/core';
import { Navbar } from '../navbar/navbar';
import { Hero } from '../hero/hero';
import { Footer } from '../footer/footer';
import { ProyectosComponent } from '../proyectos/proyectos';
import { AboutComponent } from '../about/about';
import { EducacionComponent } from '../educacion/educacion';
import { ExperienciaComponent } from '../experiencia/experiencia';


@Component({
  selector: 'app-portfolio-component',
  imports: [Navbar, Hero, AboutComponent, ExperienciaComponent, EducacionComponent, ProyectosComponent, Footer],
  templateUrl: './portfolio-component.html',
  styleUrl: './portfolio-component.css',
})
export class PortfolioComponent {

}
