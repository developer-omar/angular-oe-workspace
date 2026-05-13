import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { OeSideMenu, TitleColor } from 'oe-side-menu';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, OeSideMenu],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly title = signal('oe-testbed-app');

  TitleColor = TitleColor;

  isAuthenticated = signal(true);
}
