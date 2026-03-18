import { Component, inject, signal } from '@angular/core';
import { TuiPlatform } from '@taiga-ui/cdk/directives/platform';
import { TuiAlertService, TuiButton, TuiLink, TuiSurface, TuiTitle } from '@taiga-ui/core';
import {
  TuiCardLarge,
  TuiHeader,
  TuiList,
  TuiCardCollapsed,
  TuiCardMedium,
} from '@taiga-ui/layout';
import { TuiBadge } from '@taiga-ui/kit';
import { switchMap } from 'rxjs';
import { type PolymorpheusContent } from '@taiga-ui/polymorpheus';

@Component({
  selector: 'app-main-page',
  imports: [
    TuiButton,
    TuiCardLarge,
    TuiHeader,
    TuiPlatform,
    TuiSurface,
    TuiTitle,
    TuiList,
    TuiCardMedium,
  ],
  templateUrl: './main-page.html',
  styleUrl: './main-page.less',
})
export class MainPageComponent {
  beats = signal(['trap', 'boom-bap', 'soul']);

  private readonly alerts = inject(TuiAlertService);
  // private readonly promptService = inject(PromptService);

  protected onClick(
    choose: PolymorpheusContent,
    poorly: PolymorpheusContent,
    wisely: PolymorpheusContent,
  ): void {
    // this.promptService
    //   .open(choose, {
    //     heading: 'Taiga UI is the best',
    //     buttons: ['Absolutely!', 'No way!'],
    //   })
    //   .pipe(
    //     switchMap((response) =>
    //       response
    //         ? this.alerts.open(wisely, {
    //             appearance: 'positive',
    //           })
    //         : this.alerts.open(poorly, {
    //             appearance: 'negative',
    //           }),
    //     ),
    //   )
    //   .subscribe();
  }
}
