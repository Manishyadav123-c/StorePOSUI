import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideRouter } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { NgSelectModule } from '@ng-select/ng-select';
import { tokenInterceptor } from './services/token.interceptor';
import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),                      // 🔥 REQUIRED
    provideHttpClient(withInterceptors([tokenInterceptor])),
    importProvidersFrom(FormsModule, NgSelectModule)
  ]
};
