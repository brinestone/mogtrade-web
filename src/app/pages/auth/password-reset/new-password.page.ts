import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { form, FormRoot, FormField, validateStandardSchema } from '@angular/forms/signals';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '@mogtrade/sdk/services';
import { PasswordInput } from '@mogtrade/components/password-input/password-input';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideAlertCircle, lucideLoader } from '@ng-icons/lucide';
import { HlmAlertImports } from '@spartan-ng/helm/alert';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmCard, HlmCardImports } from '@spartan-ng/helm/card';
import { HlmFieldImports } from '@spartan-ng/helm/field';
import { HlmSpinnerImports } from '@spartan-ng/helm/spinner';
import { lastValueFrom } from 'rxjs';
import z from 'zod';

const NewPasswordSchema = z.object({
  password: z.string().min(8, 'Password must be at least 8 characters'),
  confirmPassword: z.string().min(1, 'Please confirm your password'),
}).refine((data) => data.password === data.confirmPassword, {
  message: 'Passwords do not match',
  path: ['confirmPassword'],
});

type NewPasswordForm = z.infer<typeof NewPasswordSchema>;

@Component({
  selector: 'tm-new-password-page',
  imports: [
    HlmCardImports,
    HlmButtonImports,
    HlmAlertImports,
    HlmFieldImports,
    HlmSpinnerImports,
    NgIcon,
    FormRoot,
    FormField,
    PasswordInput,
  ],
  viewProviders: [
    provideIcons({
      lucideLoader,
      lucideAlertCircle,
    }),
  ],
  hostDirectives: [HlmCard],
  templateUrl: './new-password.page.html',
  styleUrl: './new-password.page.scss',
})
export class NewPasswordPage {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly authService = inject(AuthService);
  protected readonly token = this.route.snapshot.queryParams['token'] ?? '';
  protected readonly passwordData = signal<NewPasswordForm>({ password: '', confirmPassword: '' });
  protected readonly flowStep = signal(0);
  protected readonly form = form(
    this.passwordData,
    (paths) => {
      validateStandardSchema(paths, NewPasswordSchema);
    },
    {
      submission: {
        onInvalid: () => {
          this.flowStep.set(1);
          this.form.password().focusBoundControl({ focusVisible: true });
        },
        action: async (field) => {
          try {
            await lastValueFrom(
              this.authService.submitPasswordReset({
                token: this.token,
                newPassword: field().value().password,
              }),
            );
            this.router.navigate(['/auth/login'], {
              queryParams: { reset: 'success' },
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