import { Injectable } from '@angular/core';
import { TuiPopoverService } from '@taiga-ui/cdk';
import { TUI_DIALOGS } from '@taiga-ui/core';

// import { Prompt } from './prompt.component';

export interface PromptOptions {
  readonly buttons: readonly [string, string];
  readonly heading: string;
}

// @Injectable({
//   providedIn: 'root',
//   useFactory: () =>
//     new PromptService(TUI_DIALOGS, Prompt, {
//       heading: 'Are you sure?',
//       buttons: ['Yes', 'No'],
//     }),
// })
// export class PromptService extends TuiPopoverService<PromptOptions, boolean> {}
