import {
  HttpErrorResponse,
  HttpInterceptorFn
} from '@angular/common/http';

import { inject } from '@angular/core';
import { Router } from '@angular/router';

import {
  BehaviorSubject,
  catchError,
  filter,
  switchMap,
  take,
  throwError
} from 'rxjs';

import { AuthService } from '../services/auth';


let refreshing = false;

const newTokenSubject = new BehaviorSubject<string | null>(null);


export const refreshInterceptor: HttpInterceptorFn = (req, next) => {

  const authService = inject(AuthService);
  const router = inject(Router);


  return next(req).pipe(

    catchError((error: HttpErrorResponse) => {

      // Si no es 401, dejamos pasar el error
      if (error.status !== 401) {
        return throwError(() => error);
      }


      // No intentamos refrescar las peticiones de autenticación
      if (
        req.url.includes('/api/token/') ||
        req.url.includes('/api/token/refresh/')
      ) {
        return throwError(() => error);
      }


      // Si ya hay otro refresh en proceso,
      // esperamos a que termine
      if (refreshing) {

        return newTokenSubject.pipe(

          filter((token) => token !== null),

          take(1),

          switchMap((token) => {

            const nuevaPeticion = req.clone({
              setHeaders: {
                Authorization: `Bearer ${token}`
              }
            });

            return next(nuevaPeticion);

          })

        );

      }


      // Somos la primera petición que detecta el 401
      refreshing = true;

      newTokenSubject.next(null);


      return authService.refreshToken().pipe(

        switchMap((response) => {

          const nuevoAccessToken = response.access;

          // Guardamos el nuevo token
          authService.updateAccessToken(nuevoAccessToken);

          // Avisamos a las demás peticiones
          newTokenSubject.next(nuevoAccessToken);

          // Repetimos la petición original
          const nuevaPeticion = req.clone({
            setHeaders: {
              Authorization: `Bearer ${nuevoAccessToken}`
            }
          });

          return next(nuevaPeticion);

        }),

        catchError((refreshError) => {

          // El refresh token tampoco sirve
          authService.logout();

          router.navigate(['/login']);

          return throwError(() => refreshError);

        }),

        // Siempre dejamos el estado preparado para
        // futuros refresh
        catchError((error) => {
          return throwError(() => error);
        })

      );

    })

  );

};
