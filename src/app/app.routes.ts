import { Routes } from '@angular/router';
import { Home } from './shared/presentation/views/home/home';

const baseTitle = 'GSK - Rapid Support Platform'

const supportRoutes = () =>
  import('./support/presentation/support.routes').then(m => m.supportRoutes);

const pageNotFound = () =>
  import('./shared/presentation/views/page-not-found/page-not-found').then(m => m.PageNotFound);


export const routes: Routes = [
  {
    path: 'home',
    component: Home,
    title: `${baseTitle} - Home`,
  },
  {
    path: 'support',
    loadChildren: supportRoutes
  },
  {
    path: '',
    redirectTo: '/home',
    pathMatch: 'full',
  },
  {
    path: '**',
    loadComponent: pageNotFound,
    title: `${baseTitle} - Page Not Found`,
  }

];
