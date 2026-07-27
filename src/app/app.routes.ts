import { Routes } from '@angular/router';
import { Logincomponent } from './logincomponent/logincomponent';
import { PortfolioComponent } from './portfolio-component/portfolio-component';


export const routes: Routes = [
  {
    path: '',
    component: PortfolioComponent

  },

  {
  
    path: 'login',
    component: Logincomponent
  }

];
