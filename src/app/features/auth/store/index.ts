export * from './actions';
import { EnvironmentProviders, inject, Injectable, makeEnvironmentProviders } from '@angular/core';
import { User } from '@mogtrade/sdk/schemas';
import { AuthService } from '@mogtrade/sdk/services';
import { Navigate } from '@ngxs/router-plugin';
import { SESSION_STORAGE_ENGINE, withStorageFeature } from '@ngxs/storage-plugin';
import { Action, NgxsOnInit, provideStates, State, StateContext, StateToken } from '@ngxs/store';
import { patch } from '@ngxs/store/operators';
import { tap } from 'rxjs';
import { CredentialSignUp, SignedOut } from './actions';

export type AuthStateModel = {
  principal?: User;
};
const defaultStateValue: AuthStateModel = {};

type Context = StateContext<AuthStateModel>;
export const AUTH_STATE = new StateToken<AuthStateModel>('auth');

@State({
  name: AUTH_STATE,
  defaults: defaultStateValue,
})
@Injectable({ providedIn: null })
class AuthState implements NgxsOnInit {
  private authService = inject(AuthService);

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
  ngxsOnInit(ctx: Context): void {
    this.authService.getMe().pipe(tap((principal) => ctx.setState(patch({ principal }))));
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
