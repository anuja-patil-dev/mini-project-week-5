import { ApplicationConfig, ChangeDetectionStrategy, inject, provideAppInitializer, provideBrowserGlobalErrorListeners, provideZoneChangeDetection } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { Stationstore } from './station.store';

export const appConfig: ApplicationConfig = {
  providers: [
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    //  provideAppInitializer(() => {
    //   const store = inject(Stationstore);
    //   return store.load();
    // })
  ]
};
