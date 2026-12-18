import { DecimalPipe } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { rxResource } from '@angular/core/rxjs-interop';
import { RouterLink } from '@angular/router';
import { FooterLinks } from '@app/shared/components';
import { NavBar } from '@app/shared/components/nav-bar/nav-bar';
import { StatsService } from '@mogtrade/sdk/services';
import { select } from '@ngxs/store';
import { HlmSkeleton } from '@spartan-ng/helm/skeleton';
import { isSignedIn } from '../auth/store/selectors';

@Component({
  imports: [RouterLink, HlmSkeleton, DecimalPipe, NavBar, FooterLinks],
  viewProviders: [],
  selector: 'mt-landing',
  styleUrl: './landing.page.scss',
  templateUrl: './landing.page.html',
})
export class LandingPage {
  protected readonly signedIn = select(isSignedIn);
  private readonly statsService = inject(StatsService);
  protected readonly userStats = rxResource({
    stream: () => this.statsService.getUserStats(),
  });
  protected readonly verifiedUsers = computed(
    () => this.userStats.value()?.totalVerifiedUsers ?? 0,
  );
}
