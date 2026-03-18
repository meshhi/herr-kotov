import { Routes } from '@angular/router';
import { NotFoundComponent } from '@features/not-found/not-found/not-found';
import { MainLayoutComponent } from '@layouts/main-layout/main-layout';

export const routes: Routes = [
  {
    path: '',
    component: MainLayoutComponent,
    children: [
      {
        path: 'main',
        loadChildren: () => import('@features/main/main.routes').then((m) => m.mainRoutes),
      },
      {
        path: 'about',
        loadChildren: () => import('@features/about/about.routes').then((m) => m.aboutRoutes),
      },
    ],
  },
  { path: '**', component: NotFoundComponent },
];
