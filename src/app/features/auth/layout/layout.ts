import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { LocaleSwitcher, ThemeSwitcher } from '@app/shared/components';
import { HlmCardImports } from '@spartan-ng/helm/card';

@Component({
  imports: [RouterOutlet, ThemeSwitcher, LocaleSwitcher, RouterLink, HlmCardImports],
  selector: 'mt-layout',
  styleUrl: './layout.scss',
  templateUrl: './layout.html',
})
export class Layout {}
