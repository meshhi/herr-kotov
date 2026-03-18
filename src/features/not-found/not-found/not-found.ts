import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TuiButton } from '@taiga-ui/core';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink, TuiButton],
  templateUrl: './not-found.html',
  styleUrl: './not-found.less',
})
export class NotFoundComponent {}
