import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { form, FormRoot, FormField, validateStandardSchema } from '@angular/forms/signals';
import { Router } from '@angular/router';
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

const RequestResetSchema = z.object({
  email: z.string().trim().min(1, 'Email is required').email('Invalid email address'),
});

type RequestResetForm = z.infer<typeof RequestResetSchema>;

@Component({
  selector: 'tm-request-reset-page',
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
    FormField,
  ],
  viewProviders: [
    provideIcons({
      lucideLoader,
      lucideAlertCircle,
    }),
  ],
  hostDirectives: [HlmCard],
  templateUrl: './request-reset.page.html',
  styleUrl: './request-reset.page.scss',
})
export class RequestResetPage {
  private readonly router = inject(Router);
  protected readonly authService = inject(AuthService);
  protected readonly resetData = signal<RequestResetForm>({ email: '' });
  protected readonly form = form(
    this.resetData,
    (paths) => {
      validateStandardSchema(paths, RequestResetSchema);
    },
    {
      submission: {
        action: async (field) => {
          try {
            await lastValueFrom(
              this.authService.requestPasswordReset({
                email: field().value().email,
                callbackUrl: `${window.location.origin}/auth/password-reset/confirm`,
              }),
            );
            this.router.navigate(['/auth/password-reset/sent'], {
              queryParams: { email: field().value().email },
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