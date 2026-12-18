import { Component } from '@angular/core';
import { HlmCard, HlmCardHeader, HlmCardTitle, HlmCardContent, HlmCardDescription } from '@spartan-ng/helm/card';
import { NgIcon, provideIcons } from '@ng-icons/core';
import {
  lucideUser,
  lucideShield,
  lucideBell,
  lucidePalette,
  lucideGlobe,
  lucideKey,
  lucideSettings,
} from '@ng-icons/lucide';
import { HlmButton } from '@spartan-ng/helm/button';
import { RouterLink } from '@angular/router';

@Component({
  imports: [HlmCard, HlmCardHeader, HlmCardTitle, HlmCardContent, HlmCardDescription, NgIcon, HlmButton, RouterLink],
  viewProviders: [
    provideIcons({
      lucideUser,
      lucideShield,
      lucideBell,
      lucidePalette,
      lucideGlobe,
      lucideKey,
      lucideSettings,
    }),
  ],
  selector: 'mt-settings',
  styleUrl: './settings.page.scss',
  templateUrl: './settings.page.html',
})
export class SettingsPage {}