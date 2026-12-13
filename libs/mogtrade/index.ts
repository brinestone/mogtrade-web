import { makeEnvironmentProviders } from '@angular/core';
import * as services from './services';
import { MOGTRADE_BASE_URL, provideDeviceId } from './tokens';

export function provideMogTradeApi(base: string) {
  return makeEnvironmentProviders([
    { provide: MOGTRADE_BASE_URL, multi: false, useValue: base },
    ...Object.values(services),
    provideDeviceId()
  ]);
}
