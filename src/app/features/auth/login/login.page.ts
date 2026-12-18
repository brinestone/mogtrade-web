import { Component, inject, signal } from '@angular/core';
import { form, FormField, FormRoot, required } from '@angular/forms/signals';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { actionsInProgress } from '@app/utils';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCircleAlert, lucideLoader } from '@ng-icons/lucide';
import { remixGoogleFill } from '@ng-icons/remixicon';
import { HlmAlert, HlmAlertDescription, HlmAlertTitle } from '@spartan-ng/helm/alert';
import { HlmButton } from '@spartan-ng/helm/button';
import {
  HlmCard,
  HlmCardAction,
  HlmCardContent,
  HlmCardFooter,
  HlmCardHeader,
} from '@spartan-ng/helm/card';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { HlmInput } from '@spartan-ng/helm/input';
import { HlmMarker, HlmMarkerContent } from '@spartan-ng/helm/marker';
import { HlmSpinner } from '@spartan-ng/helm/spinner';
import { CredentialSignIn, OauthSignIn } from '../store';
import { Actions, dispatch, ofActionDispatched } from '@ngxs/store';
import { HttpErrorResponse } from '@angular/common/http';
import { toSignal } from '@angular/core/rxjs-interop';
import { map } from 'rxjs';
import { Navigate } from '@ngxs/router-plugin';

type LoginModel = {
  email: string;
  password: string;
};

const defaultLoginModelValue: LoginModel = {
  email: '',
  password: '',
};

@Component({
  imports: [
    HlmFieldImports,
    HlmCardHeader,
    HlmCardContent,
    HlmCardAction,
    NgIcon,
    HlmAlert,
    HlmAlertTitle,
    HlmAlertDescription,
    FormRoot,
    RouterLink,
    FormField,
    HlmInput,
    HlmMarker,
    HlmSpinner,
    HlmMarkerContent,
    HlmButton,
    HlmCardFooter,
  ],
  viewProviders: [
    provideIcons({
      lucideCircleAlert,
      remixGoogleFill,
      lucideLoader,
    }),
  ],
  selector: 'mt-login',
  styleUrl: './login.page.scss',
  templateUrl: './login.page.html',
  hostDirectives: [HlmCard],
  host: {
    class: 'light:shadow-md w-full max-w-md',
  },
})
export class LoginPage {
  private readonly actions$ = inject(Actions);
  protected readonly oauthSignInProvider = toSignal(
    this.actions$.pipe(
      ofActionDispatched(OauthSignIn),
      map((o) => o.provider),
    ),
  );
  protected readonly credentialSignIn = dispatch(CredentialSignIn);
  private readonly route = inject(ActivatedRoute);
  protected readonly oauthSignIn = dispatch(OauthSignIn);
  protected readonly navigate = dispatch(Navigate);
  protected readonly signingIn = actionsInProgress(CredentialSignIn, OauthSignIn);
  protected readonly oauthSigningIn = actionsInProgress(OauthSignIn);
  protected readonly formData = signal<LoginModel>(defaultLoginModelValue);
  protected readonly formModel = form(
    this.formData,
    (paths) => {
      const reqMsg = $localize`:validation message|Required field validation@@msg.required_field:This field is required`;
      required(paths.email, { message: reqMsg });
      required(paths.password, { message: reqMsg });
    },
    {
      submission: {
        action: async (root) => {
          const { email, password } = root().value();
          try {
            await this.credentialSignIn(email, password);
            const redirect = decodeURIComponent(
              this.route.snapshot.queryParams['continue'] || '/console',
            );
            return await this.navigate([redirect]);
          } catch (e) {
            let msg: string;
            if (e instanceof HttpErrorResponse) {
              msg = e.error?.error ?? e.message;
            } else {
              msg = (e as Error).message;
            }
            return { message: msg, kind: 'server' };
          }
        },
      },
    },
  );
  protected oauthProviders = [
    {
      label: 'Google',
      icon: 'remixGoogleFill',
      name: 'google',
      handler: this.handleGoogleSignIn.bind(this),
    },
  ];
  private async handleGoogleSignIn() {
    this.oauthSigningIn();
  }
}
