import { Component, inject } from '@angular/core';
import { AuthStore } from '@mogtrade/app/store/auth/store';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { HlmAvatarImports } from '@spartan-ng/helm/avatar';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideUser, lucideEdit, lucideMail, lucideCheck } from '@ng-icons/lucide';

@Component({
  selector: 'tm-profile-page',
  imports: [HlmCardImports, HlmButtonImports, HlmAvatarImports, NgIcon],
  viewProviders: [
    provideIcons({
      lucideUser,
      lucideEdit,
      lucideMail,
      lucideCheck,
    }),
  ],
  templateUrl: './profile.page.html',
  styleUrl: './profile.page.scss',
})
export class ProfilePage {
  protected readonly principal = inject(AuthStore).principal;
}