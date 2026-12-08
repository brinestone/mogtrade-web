import { Component, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '@mogtrade/sdk/services';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideAlertCircle, lucideKey, lucideCheckCircle } from '@ng-icons/lucide';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmSpinnerImports } from '@spartan-ng/helm/spinner';
import { HlmAlertImports } from '@spartan-ng/helm/alert';

@Component({
  selector: 'tm-confirm-reset-page',
  imports: [HlmCardImports, HlmButtonImports, HlmSpinnerImports, HlmAlertImports, NgIcon],
  viewProviders: [
    provideIcons({
      lucideAlertCircle,
      lucideKey,
      lucideCheckCircle,
    }),
  ],
  templateUrl: './confirm-reset.page.html',
  styleUrl: './confirm-reset.page.scss',
})
export class ConfirmResetPage {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly authService = inject(AuthService);
  protected readonly token = this.route.snapshot.queryParams['token'] ?? '';
  protected readonly loading = signal(true);
  protected readonly valid = signal(false);
  protected readonly error = signal('');

  constructor() {
    this.verifyToken();
  }

  private async verifyToken() {
    try {
      await this.authService.confirmPasswordReset({ token: this.token }).toPromise();
      this.valid.set(true);
    } catch (e) {
      this.error.set('Invalid or expired reset token');
    } finally {
      this.loading.set(false);
    }
  }

  protected goToNewPassword() {
    this.router.navigate(['/auth/password-reset/new'], { queryParams: { token: this.token } });
  }

  protected requestNewLink() {
    this.router.navigate(['/auth/password-reset']);
  }
}