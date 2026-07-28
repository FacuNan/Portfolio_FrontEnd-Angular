import { Routes } from '@angular/router';
import { Logincomponent } from './logincomponent/logincomponent';
import { PortfolioComponent } from './portfolio-component/portfolio-component';
import { Dashboard } from './dashboard/dashboard/dashboard';
import { AboutComponent } from './about/about';
import { Proyectos } from './dashboard/proyectos/proyectos';
import { About } from './dashboard/about/about';
import { EducacionDashboard } from './dashboard/educacion/educacion';
import { ExperienciaDashboard } from './dashboard/experiencia/experiencia';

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
        path: 'educacion', component: EducacionDashboard
      },
      {
        path: 'experiencia', component: ExperienciaDashboard
      },
      {
        path: 'proyectos', component: Proyectos
      }
    ]
  }

];
