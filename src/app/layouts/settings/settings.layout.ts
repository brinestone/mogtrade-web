import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideUser,
  lucideShield,
  lucideIdCard,
  lucideSettings,
  lucideCreditCard,
} from '@ng-icons/lucide';
import { HlmTabsImports } from '@spartan-ng/helm/tabs';

@Component({
  selector: 'tm-settings',
  imports: [RouterOutlet, HlmTabsImports, NgIcon, RouterLink],
  templateUrl: './settings.layout.html',
  styleUrl: './settings.layout.scss',
  viewProviders: [
    provideIcons({
      lucideUser,
      lucideShield,
      lucideIdCard,
      lucideSettings,
      lucideCreditCard,
    }),
  ],
})
export class SettingsLayout {
  protected readonly currentTab = signal('profile');
  protected readonly tabs = [
    { id: 'profile', label: 'Profile', icon: 'lucideUser', path: '/console/settings/profile' },
    { id: 'security', label: 'Security', icon: 'lucideShield', path: '/console/settings/security' },
    { id: 'kyc', label: 'Identity Verification', icon: 'lucideIdCard', path: '/console/settings/kyc' },
    { id: 'payment', label: 'Payment Methods', icon: 'lucideCreditCard', path: '/console/settings/payment' },
  ];
}