import { Component, input, output } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

export enum TitleColor {
  red = 'text-red-500',
  green = 'text-green-500',
  blue = 'text-blue-500',
  purple = 'text-purple-500',
}

@Component({
  selector: 'lib-oe-side-menu',
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './oe-side-menu.html',
  styles: ``,
})
export class OeSideMenu {
  isAuthenticated = input(false);

  title = input('OE');
  subTitle = input('Corp');

  titleColor = input<TitleColor>(TitleColor.purple);

  onSignOut = output();
  onSignIn = output();
}
