import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { form, FormRoot, FormField, validateStandardSchema } from '@angular/forms/signals';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthStore } from '@mogtrade/app/store/auth/store';
import { PasswordInput } from '@mogtrade/components/password-input/password-input';
import { AuthService } from '@mogtrade/sdk/services';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideAlertCircle, lucideLoader } from '@ng-icons/lucide';
import { HlmAlertImports } from '@spartan-ng/helm/alert';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmCard, HlmCardImports } from '@spartan-ng/helm/card';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { HlmInputImports } from '@spartan-ng/helm/input';
import { HlmLabelImports } from '@spartan-ng/helm/label';
import { HlmSpinnerImports } from '@spartan-ng/helm/spinner';
import { lastValueFrom } from 'rxjs';
import z from 'zod';

const SignupSchema = z
  .object({
    firstName: z.string().trim().min(1, 'First name is required'),
    lastName: z.string().trim().min(1, 'Last name is required'),
    email: z.string().trim().min(1, 'Email is required').email('Invalid email address'),
    password: z.string().min(8, 'Password must be at least 8 characters'),
    confirmPassword: z.string().min(1, 'Please confirm your password'),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: 'Passwords do not match',
    path: ['confirmPassword'],
  });

type SignupForm = z.infer<typeof SignupSchema>;

@Component({
  selector: 'tm-signup-page',
  imports: [
    HlmCardImports,
    HlmButtonImports,
    HlmAlertImports,
    HlmFieldImports,
    HlmInputImports,
    HlmLabelImports,
    HlmSpinnerImports,
    NgIcon,
    FormRoot,
    PasswordInput,
    FormField,
  ],
  viewProviders: [
    provideIcons({
      lucideLoader,
      lucideAlertCircle,
    }),
  ],
  hostDirectives: [HlmCard],
  templateUrl: './signup.page.html',
  styleUrl: './signup.page.scss',
})
export class SignupPage {
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  protected readonly store = inject(AuthStore);
  protected readonly authService = inject(AuthService);
  protected readonly signupData = signal<SignupForm>({
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  protected readonly flowStep = signal(0);
  protected readonly form = form(
    this.signupData,
    (paths) => {
      validateStandardSchema(paths, SignupSchema);
    },
    {
      submission: {
        onInvalid: () => {
          this.flowStep.set(1);
          this.form.password().focusBoundControl({ focusVisible: true });
        },
        action: async (field) => {
          const { firstName, lastName, email, password } = field().value();
          try {
            await lastValueFrom(
              this.authService.credentialSignUp({
                names: `${firstName} ${lastName}`,
                email,
                password,
                confirmPassword: password,
              }),
            );
            this.router.navigate(['/auth/login'], {
              queryParams: { registered: 'true' },
            });
          } catch (e) {
            const err = e as HttpErrorResponse;
            return { kind: 'submissionError', message: err.error?.error ?? err.message };
          }
          return;
        },
      },
    },
  );
}