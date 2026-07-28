import { Routes } from '@angular/router';
import { Logincomponent } from './logincomponent/logincomponent';
import { PortfolioComponent } from './portfolio-component/portfolio-component';
import { Dashboard } from './dashboard/dashboard/dashboard';
import { AboutComponent } from './about/about';
import { EducacionComponent } from './educacion/educacion';
import { ExperienciaComponent } from './experiencia/experiencia';
import { ProyectosComponent } from './proyectos/proyectos';
import { Proyectos } from './dashboard/proyectos/proyectos';
import { Educacion } from './dashboard/educacion/educacion';
import { Experiencia } from './dashboard/experiencia/experiencia';
import { About } from './dashboard/about/about';


export const routes: Routes = [
  {
    path: '',
    component: PortfolioComponent

  },

  {
  
    path: 'login',
    component: Logincomponent
  },

  {
    path: 'dashboard',
    component: Dashboard,
    children : [
      {
        path: 'about', component: About
      },
      {
        path: 'educacion', component: Educacion
      },
      {
        path: 'experiencia', component: Experiencia
      },
      {
        path: 'proyectos', component: Proyectos
      }
    ]
  }

];
