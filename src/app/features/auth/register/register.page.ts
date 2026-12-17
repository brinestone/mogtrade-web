import { Component, inject, signal } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { email, form, FormField, FormRoot, required, validate } from '@angular/forms/signals';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { actionsInProgress } from '@app/utils';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideCircleAlert, lucideLoader } from '@ng-icons/lucide';
import { remixGoogleFill } from '@ng-icons/remixicon';
import { Navigate } from '@ngxs/router-plugin';
import { Actions, dispatch, ofActionDispatched } from '@ngxs/store';
import { HlmAlert, HlmAlertDescription, HlmAlertTitle } from '@spartan-ng/helm/alert';
import { HlmButton } from '@spartan-ng/helm/button';
import {
  HlmCard,
  HlmCardAction,
  HlmCardContent,
  HlmCardFooter,
  HlmCardHeader,
  HlmCardTitle,
} from '@spartan-ng/helm/card';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { HlmInput } from '@spartan-ng/helm/input';
import { HlmMarker, HlmMarkerContent } from '@spartan-ng/helm/marker';
import { HlmSpinner } from '@spartan-ng/helm/spinner';
import { map } from 'rxjs';
import { CredentialSignUp, OauthSignIn } from '../store';

type RegisterModel = {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  consent: boolean;
};

@Component({
  imports: [
    HlmAlert,
    HlmAlertDescription,
    HlmAlertTitle,
    HlmCardHeader,
    HlmCardContent,
    HlmMarker,
    HlmMarkerContent,
    HlmCardFooter,
    HlmInput,
    HlmSpinner,
    NgIcon,
    HlmCardAction,
    HlmCardTitle,
    RouterLink,
    HlmFieldImports,
    HlmButton,
    FormRoot,
    FormField,
  ],
  viewProviders: [
    provideIcons({
      remixGoogleFill,
      lucideLoader,
      lucideCircleAlert,
    }),
  ],
  selector: 'mt-register',
  styleUrl: './register.page.scss',
  templateUrl: './register.page.html',
  hostDirectives: [HlmCard],
  host: {
    class: 'light:shadow-md w-full max-w-md',
  },
})
export class RegisterPage {
  protected oauthProviders = [
    {
      label: $localize`Google`,
      name: 'google' as const,
      icon: 'remixGoogleFill',
      handler: this.handleGoogleSignUp.bind(this),
    },
  ];
  protected formData = signal<RegisterModel>({
    confirmPassword: '',
    consent: false,
    email: '',
    password: '',
    name: '',
  });
  private actions$ = inject(Actions);
  protected readonly oauthSignInProvider = toSignal(
    this.actions$.pipe(
      ofActionDispatched(OauthSignIn),
      map((o) => o.provider),
    ),
  );
  private readonly signUp = dispatch(CredentialSignUp);
  private readonly navigate = dispatch(Navigate);
  private readonly route = inject(ActivatedRoute);
  protected readonly signingUp = actionsInProgress(OauthSignIn, CredentialSignUp);
  protected readonly oauthSigningIn = actionsInProgress(OauthSignIn);
  protected formModel = form(
    this.formData,
    (paths) => {
      const reqMsg = $localize`:validation message|Required field validation@@msg.required_field:This field is required`;
      required(paths.email, {
        message: reqMsg,
      });
      email(paths.email, {
        message: $localize`:validation message|Email field validation@@msg.email:Invalid email`,
      });
      required(paths.password, { message: reqMsg });
      required(paths.confirmPassword, { message: reqMsg });
      required(paths.name, { message: reqMsg });
      validate(paths.confirmPassword, ({ value, valueOf }) =>
        value() == valueOf(paths.password)
          ? null
          : {
              kind: 'passwordMismatch',
              message: $localize`:validation message|password verification check message@@msg.pwd_mismatch:Passwords do not match`,
            },
      );
    },
    {
      submission: {
        onInvalid: (root) => {
          root().markAsTouched();
        },
        action: async (root) => {
          const { name, password, email: userEmail, confirmPassword } = root().value();
          try {
            await this.signUp(name, userEmail, password, confirmPassword);
            void this.navigate(
              ['../login'],
              { registered: true },
              { relativeTo: this.route, queryParamsHandling: 'preserve' },
            );
            return null;
          } catch (e) {
            const err = e as Error;
            return { kind: 'submission', message: err.message };
          }
        },
      },
    },
  );

  protected async handleGoogleSignUp() {}
}
