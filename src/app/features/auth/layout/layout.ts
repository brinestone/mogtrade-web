import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { LocaleSwitcher, ThemeSwitcher } from '@app/shared/components';

@Component({
  imports: [RouterOutlet, ThemeSwitcher, LocaleSwitcher, RouterLink],
  selector: 'mt-layout',
  styleUrl: './layout.scss',
  templateUrl: './layout.html',
})
export class Layout {}
