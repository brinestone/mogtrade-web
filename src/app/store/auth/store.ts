import { inject, Provider } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '@mogtrade/sdk/services';
import { patchState, signalStore, withHooks, withMethods, withState } from '@ngrx/signals';
import { Events, withEventHandlers } from '@ngrx/signals/events';
import { produce } from 'immer';
import { jwtDecode, JwtPayload } from 'jwt-decode';
import { tap, Observable } from 'rxjs';
import { Principal } from '../../../models/principal';
import { isJwtValid, isOnBrowser } from '../../utils';
import { authEvents } from './events';
import { CredentialSignInResponseContentOutput } from '@mogtrade/sdk/schemas/models';
import { getDeviceId } from '../../utils/device-id';

export interface AuthStoreState {
  principal: Principal | null;
  accessToken: string | null;
  signedIn: boolean;
  signingIn: boolean;
  deviceId: string;
}

const defaultState: AuthStoreState = {
  principal: null,
  signedIn: false,
  accessToken: null,
  signingIn: false,
  deviceId: '',
};

export const AuthStore = signalStore(
  withState(defaultState),
  withMethods((store, authService = inject(AuthService)) => ({
    reset() {
      patchState(store, defaultState);
      sessionStorage.removeItem('act');
    },
    initializeDeviceId() {
      const deviceId = getDeviceId();
      patchState(store, (state) => ({ ...state, deviceId }));
    },
    updatePrincipal: (token: string) => {
      const principal = parsePrincipal(token);
      patchState(store, (state) =>
        produce(state, (draft) => {
          draft.signedIn = isJwtValid(token);
          draft.principal = principal;
          draft.accessToken = token;
        }),
      );
    },
    storeAccessToken: (token: string) => {
      sessionStorage.setItem('act', token);
      patchState(store, (u) =>
        produce(u, (draft) => {
          draft.accessToken = token;
        }),
      );
    },
    signIn: (credentials: { email: string; password: string }): Observable<CredentialSignInResponseContentOutput> => {
      const deviceId = store.deviceId();
      return authService.credentialSignIn(credentials, {
        headers: { 'X-D-Id': deviceId },
      });
    },
    rotateToken: () => {
      const deviceId = store.deviceId();
      return authService.rotateAccessToken({
        headers: { 'X-D-Id': deviceId },
      });
    },
  })),
  withEventHandlers((store, events = inject(Events), router = inject(Router)) => ({
    signOut: events.on(authEvents.signOut).pipe(
      tap(() => {
        store.reset();
        router.navigate(['/auth'], { onSameUrlNavigation: 'reload' });
      }),
    ),
  })),
  withHooks({
    onInit(store) {
      if (!isOnBrowser()) return;
      store.initializeDeviceId();

      const storedToken = sessionStorage.getItem('act');
      if (storedToken) {
        store.updatePrincipal(storedToken);
        patchState(store, () => ({ accessToken: storedToken }));
      }
    },
  }),
);

function parsePrincipal(token: string) {
  const payload = jwtDecode<
    {
      custom_fields: Record<string, boolean | null | string | number>;
    } & JwtPayload
  >(token);
  const principal = Principal.parse({
    displayName: payload.custom_fields['display_name'],
    email: payload.custom_fields['email'],
    emailVerified: payload.custom_fields['email_verified'],
    photo: payload.custom_fields['photo'],
    id: payload.sub,
  });
  return principal;
}

export function provideAuthStore() {
  return [{ provide: AuthService }, { provide: AuthStore, multi: false }] as Provider[];
}