import { makeEnvironmentProviders } from '@angular/core';
import { MOGTRADE_BASE_URL, provideDeviceId } from './tokens';
import * as services from './services';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { apiBaseInterceptor } from './interceptors/api-base-interceptor';

export function provideMogTradeApi(base: string) {
  return makeEnvironmentProviders([
    { provide: MOGTRADE_BASE_URL, multi: false, useValue: base },
    ...Object.values(services),
    provideHttpClient(withInterceptors([apiBaseInterceptor()])),
    provideDeviceId()
  ]);
}
