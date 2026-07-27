import { Routes } from '@angular/router';
import { Logincomponent } from './logincomponent/logincomponent';
import { PortfolioComponent } from './portfolio-component/portfolio-component';
import { Dashboard } from './dashboard/dashboard/dashboard';
import { AboutComponent } from './about/about';
import { EducacionComponent } from './educacion/educacion';
import { ExperienciaComponent } from './experiencia/experiencia';
import { ProyectosComponent } from './proyectos/proyectos';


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
        path: 'about', component: AboutComponent
      },
      {
        path: 'educacion', component: EducacionComponent
      },
      {
        path: 'experiencia', component: ExperienciaComponent
      },
      {
        path: 'proyectos', component: ProyectosComponent
      }
    ]
  }

];
