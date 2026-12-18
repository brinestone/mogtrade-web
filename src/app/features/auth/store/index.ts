export * from './actions';
import { EnvironmentProviders, inject, Injectable, makeEnvironmentProviders } from '@angular/core';
import { User } from '@mogtrade/sdk/schemas';
import { AuthService } from '@mogtrade/sdk/services';
import { Navigate } from '@ngxs/router-plugin';
import { SESSION_STORAGE_ENGINE, withStorageFeature } from '@ngxs/storage-plugin';
import { Action, NgxsOnInit, provideStates, State, StateContext, StateToken } from '@ngxs/store';
import { patch } from '@ngxs/store/operators';
import { catchError, concatMap, tap, throwError } from 'rxjs';
import {
  AuthRefreshed,
  CredentialSignIn,
  CredentialSignUp,
  OauthSignIn,
  RefreshAuth,
  SignedOut,
  SignOut,
} from './actions';
import { HttpErrorResponse } from '@angular/common/http';

export type AuthStateModel = {
  principal?: User;
  signedIn: boolean;
};
const defaultStateValue: AuthStateModel = { signedIn: false };

type Context = StateContext<AuthStateModel>;
export const AUTH_STATE = new StateToken<AuthStateModel>('auth');

@State({
  name: AUTH_STATE,
  defaults: defaultStateValue,
})
@Injectable({ providedIn: null })
class AuthState implements NgxsOnInit {
  private authService = inject(AuthService);

  @Action(SignOut, { cancelUncompleted: true })
  onSignOut(ctx: Context) {
    return this.authService.signOut().pipe(
      tap(() => ctx.dispatch(SignedOut)),
      catchError((e: HttpErrorResponse) => {
        if (e.status == 401) return ctx.dispatch(SignedOut);
        return throwError(() => e);
      }),
    );
  }

  @Action(CredentialSignIn, { cancelUncompleted: true })
  onCredentialSignIn(ctx: Context, action: CredentialSignIn) {
    return this.authService.credentialSignIn(action).pipe(
      tap(() => ctx.setState(patch({ signedIn: true }))),
      concatMap(() => ctx.dispatch(RefreshAuth)),
    );
  }

  @Action(CredentialSignUp, { cancelUncompleted: true })
  onCredentialSignUp(ctx: Context, action: CredentialSignUp) {
    return this.authService.credentialSignUp({
      names: action.name,
      confirmPassword: action.confirmPassword,
      email: action.email,
      password: action.password,
    });
  }

  @Action(SignedOut)
  onSignedOut(ctx: Context) {
    return ctx
      .dispatch(new Navigate(['/auth/login'], undefined, { onSameUrlNavigation: 'reload' }))
      .pipe(tap(() => ctx.setState(defaultStateValue)));
  }

  @Action(RefreshAuth, { cancelUncompleted: true })
  onRefresh(ctx: Context) {
    return this.authService.getMe().pipe(
      tap((principal) => ctx.setState(patch({ principal }))),
      concatMap(() => ctx.dispatch(AuthRefreshed)),
    );
  }

  @Action(OauthSignIn)
  onOauthSignIn(ctx: Context, { provider, redirectUrl }: OauthSignIn) {
    if (provider == 'google') {
      return this.authService
        .beginGoogleSignIn({ redirect: redirectUrl })
        .pipe(tap(({ redirect }) => (location.href = redirect)));
    }

    return throwError(() => new Error('Invalid oauth provider: ' + provider));
  }

  ngxsOnInit(ctx: Context): void {
    if (ctx.getState().signedIn) ctx.dispatch(RefreshAuth);
  }
}

export function provideAuthState(...features: EnvironmentProviders[]) {
  return makeEnvironmentProviders([
    AuthService,
    provideStates(
      [AuthState],
      withStorageFeature([
        {
          key: AUTH_STATE,
          engine: SESSION_STORAGE_ENGINE,
        },
      ]),
      ...features,
    ),
  ]);
}
