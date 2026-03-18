import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { TuiButton, TuiTitle } from '@taiga-ui/core';

@Component({
  selector: 'app-main-layout',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, TuiButton, TuiTitle],
  templateUrl: './main-layout.html',
  styleUrl: './main-layout.less',
})
export class MainLayoutComponent {}
