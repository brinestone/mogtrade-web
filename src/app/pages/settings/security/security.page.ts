import { Component } from '@angular/core';
import { HlmCardImports } from '@spartan-ng/helm/card';
import { HlmButtonImports } from '@spartan-ng/helm/button';
import { NgIcon, provideIcons } from '@ng-icons/core';
import { lucideShield, lucideKey, lucideSmartphone, lucideRefreshCw, lucideTrash2 } from '@ng-icons/lucide';

@Component({
  selector: 'tm-security-page',
  imports: [HlmCardImports, HlmButtonImports, NgIcon],
  viewProviders: [
    provideIcons({
      lucideShield,
      lucideKey,
      lucideSmartphone,
      lucideRefreshCw,
      lucideTrash2,
    }),
  ],
  templateUrl: './security.page.html',
  styleUrl: './security.page.scss',
})
export class SecurityPage {}