import {
  assertInInjectionContext,
  inject,
  InjectionToken,
  makeEnvironmentProviders,
  provideAppInitializer,
} from '@angular/core';
import { GetResult, load } from '@fingerprintjs/fingerprintjs';

let deviceInfo: GetResult;

export const MOGTRADE_BASE_URL = new InjectionToken<string>('mogtrade.baseUrl');
const DEVICE_ID = new InjectionToken<string>('mogtrade.deviceId');
export function provideDeviceId() {
  return makeEnvironmentProviders([
    provideAppInitializer(async () => {
      const agent = await load();
      deviceInfo = await agent.get();
    }),
    { provide: DEVICE_ID, useFactory: () => deviceInfo.visitorId, multi: false },
  ]);
}

export function injectDeviceId() {
  assertInInjectionContext(injectDeviceId);
  return inject(DEVICE_ID);
}
