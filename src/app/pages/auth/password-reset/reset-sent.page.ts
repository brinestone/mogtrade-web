import { Component, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideMail, lucideRefreshCw } from '@ng-icons/lucide';

@Component({
  selector: 'tm-reset-sent-page',
  imports: [HlmCardImports, HlmButtonImports, NgIcon],
  viewProviders: [
    provideIcons({
      lucideMail,
      lucideRefreshCw,
    }),
  ],
  templateUrl: './reset-sent.page.html',
  styleUrl: './reset-sent.page.scss',
})
export class ResetSentPage {
  private readonly route = inject(ActivatedRoute);
  protected readonly email = this.route.snapshot.queryParams['email'] ?? '';

  protected resendEmail() {
    window.location.reload();
  }
}