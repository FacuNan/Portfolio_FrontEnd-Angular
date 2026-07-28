import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideHttpClient, withInterceptors } from '@angular/common/http';

import { routes } from './app.routes';
import { provideClientHydration } from '@angular/platform-browser';
import { authInterceptor} from './interceptors/auth-interceptor'
import { refreshInterceptor } from './interceptors/refresh-interceptor';


export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
 
    provideHttpClient(
      withInterceptors([authInterceptor, refreshInterceptor])
    )
  ]
};