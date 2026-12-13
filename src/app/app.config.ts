import {
  ApplicationConfig,
  inject,
  isDevMode,
  PLATFORM_ID,
  provideBrowserGlobalErrorListeners,
} from '@angular/core';
import { provideRouter, withViewTransitions } from '@angular/router';

import { isPlatformServer } from '@angular/common';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideClientHydration } from '@angular/platform-browser';
import { provideMogTradeApi } from '@mogtrade/sdk/index';
import { apiBaseInterceptor } from '@mogtrade/sdk/interceptors/api-base-interceptor';
import { withNgxsLoggerPlugin } from '@ngxs/logger-plugin';
import { NavigationActionTiming, withNgxsRouterPlugin } from '@ngxs/router-plugin';
import { withNgxsStoragePlugin } from '@ngxs/storage-plugin';
import { provideStore } from '@ngxs/store';
import { provideSpartanHlm } from '@spartan-ng/helm/utils';
import { environment } from 'src/environments/environment';
import { routes } from './app.routes';
import { autoRefreshInterceptor } from './features/auth/interceptors';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes, withViewTransitions({ skipInitialTransition: true })),
    provideClientHydration(),
    provideSpartanHlm(),
    provideMogTradeApi(environment.apiOrigin),

    provideHttpClient(withInterceptors([apiBaseInterceptor(), autoRefreshInterceptor])),
    provideStore(
      [],
      withNgxsRouterPlugin({ navigationActionTiming: NavigationActionTiming.PreActivation }),
      withNgxsLoggerPlugin({
        disabled: !isDevMode(),
        filter: () => {
          const platform = inject(PLATFORM_ID);
          return !isPlatformServer(platform);
        },
      }),
      withNgxsStoragePlugin({ keys: [], namespace: 'mogtrade' }),
    ),
  ],
};
