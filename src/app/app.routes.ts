import { Routes } from '@angular/router';

export const routes: Routes = [

  {
    path: '',
    redirectTo: 'inicio',
    pathMatch: 'full'
  },
  {
    path: 'inicio',
    loadComponent: () => import('./features/home/home').then(m => m.HomeComponent)
  },
  {
    path: 'producto',
    loadComponent: () => import('./features/producto/producto').then(m => m.ProductoComponent)
  },
  {
    path: 'ver-productos',
    loadComponent: () => import('./features/ver-productos/ver-productos').then(m => m.VerProductosComponent)
  }

];
