import { Routes } from '@angular/router'
import { authGuard } from './guards/auth.guard'

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
  {
    path: 'home',
    loadComponent: () => import('./features/home/home').then(m => m.Home),
    canActivate: [authGuard]
  },
  {
    path: 'drivers',
    loadComponent: () => import('./features/driver-list/driver-list').then(m => m.DriverList),
    canActivate: [authGuard]
  },
  {
    path: 'drivers/:id',
    loadComponent: () => import('./features/driver-detail/driver-detail').then(m => m.DriverDetail),
    canActivate: [authGuard]
  },
  {
    path: 'register',
    loadComponent: () => import('./features/driver-register/driver-register').then(m => m.DriverRegister),
    canActivate: [authGuard]
  },
  { path: '**', redirectTo: '/home' }
]
