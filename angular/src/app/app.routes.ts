import { Routes } from '@angular/router';
import { AuthPage } from './auth/auth-page';
import { Home } from './home/home';

export const routes: Routes = [
  {
    path: '',
    component: AuthPage,
  },
  {
    path: 'home',
    component: Home,
  },
  {
    path: '**',
    redirectTo: '',
  },
];
