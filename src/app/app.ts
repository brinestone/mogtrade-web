import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { LocaleSwitcherComponent } from './shared/components/locale-switcher/locale-switcher';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, LocaleSwitcherComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('mogtrade');
}
