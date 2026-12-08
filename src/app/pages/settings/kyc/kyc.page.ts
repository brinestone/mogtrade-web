import { Component, inject, computed } from '@angular/core';
import { KycStore } from '@mogtrade/app/store/kyc/store';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmSpinnerImports } from '@spartan-ng/helm/spinner';
import { HlmAlertImports } from '@spartan-ng/helm/alert';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideCheckCircle,
  lucideAlertCircle,
  lucideClock,
  lucideXCircle,
  lucideShield,
  lucideUserCheck,
  lucideFileText,
  lucideUpload,
  lucideArrowRight,
  lucideChevronRight,
} from '@ng-icons/lucide';
import { RouterLink } from '@angular/router';

type KycStatus = 'pending' | 'verifying' | 'verified' | 'rejected' | 'expired' | 'not_started';

const statusConfig: Record<KycStatus, { label: string; icon: string; variant: 'default' | 'secondary' | 'destructive' | 'outline' }> = {
  not_started: { label: 'Not Started', icon: 'lucideClock', variant: 'secondary' },
  pending: { label: 'Pending', icon: 'lucideClock', variant: 'default' },
  verifying: { label: 'Under Review', icon: 'lucideShield', variant: 'default' },
  verified: { label: 'Verified', icon: 'lucideUserCheck', variant: 'default' },
  rejected: { label: 'Rejected', icon: 'lucideXCircle', variant: 'destructive' },
  expired: { label: 'Expired', icon: 'lucideAlertCircle', variant: 'destructive' },
};

const steps = [
  { id: 'profile', label: 'Profile', icon: 'lucideUserCheck', href: '/console/settings/kyc/profile' },
  { id: 'documents', label: 'Documents', icon: 'lucideFileText', href: '/console/settings/kyc/documents' },
  { id: 'submit', label: 'Submit', icon: 'lucideUpload', href: '/console/settings/kyc/submit' },
  { id: 'verified', label: 'Verified', icon: 'lucideShield', href: '' },
];

@Component({
  selector: 'tm-kyc-page',
  imports: [HlmCardImports, HlmButtonImports, HlmSpinnerImports, HlmAlertImports, NgIcon, RouterLink],
  viewProviders: [
    provideIcons({
      lucideCheckCircle,
      lucideAlertCircle,
      lucideClock,
      lucideXCircle,
      lucideShield,
      lucideUserCheck,
      lucideFileText,
      lucideUpload,
      lucideArrowRight,
      lucideChevronRight,
    }),
  ],
  templateUrl: './kyc.page.html',
  styleUrl: './kyc.page.scss',
})
export class KycPage {
  protected readonly store = inject(KycStore);

  protected readonly status = computed<KycStatus>(() => {
    const s = this.store.status();
    if (!s) return 'not_started';
    return s as KycStatus;
  });

  protected readonly statusConfig = computed(() => statusConfig[this.status()]);
  protected readonly pendingActions = computed(() => this.store.pendingActions() ?? []);
  protected readonly isReady = computed(() => this.store.isReady() ?? false);
  protected readonly expiresAt = computed(() => this.store.expiresAt());

  protected readonly steps = steps;

  protected readonly currentStepIndex = computed(() => {
    const status = this.status();
    if (status === 'verified') return 3;
    if (status === 'verifying') return 2;
    if (this.pendingActions().includes('documents')) return 1;
    if (this.pendingActions().includes('profile') || status === 'pending') return 0;
    return 0;
  });

  protected getStepState(index: number): 'completed' | 'current' | 'upcoming' {
    const current = this.currentStepIndex();
    if (index < current) return 'completed';
    if (index === current) return 'current';
    return 'upcoming';
  }

  protected formatDate(timestamp?: number): string {
    if (!timestamp) return '';
    return new Date(timestamp * 1000).toLocaleDateString(undefined, {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }

  protected getNextStepUrl(): string {
    const status = this.status();
    const pending = this.pendingActions();

    if (status === 'not_started') return '/console/settings/kyc/profile';
    if (pending.includes('profile')) return '/console/settings/kyc/profile';
    if (pending.includes('documents')) return '/console/settings/kyc/documents';
    if (this.isReady()) return '/console/settings/kyc/submit';
    return '/console/settings/kyc/profile';
  }

  protected getStepColor(index: number): string {
    const state = this.getStepState(index);
    if (state === 'completed') return 'green-500';
    if (state === 'current') return 'primary';
    return 'muted-foreground';
  }

  protected getStatusBadgeClass(): string {
    const variant = this.statusConfig().variant;
    switch (variant) {
      case 'default':
        return 'bg-primary/10 text-primary';
      case 'secondary':
        return 'bg-secondary text-secondary-foreground';
      case 'destructive':
        return 'bg-destructive/10 text-destructive';
      case 'outline':
        return 'border border-input bg-background';
      default:
        return 'bg-secondary text-secondary-foreground';
    }
  }
}