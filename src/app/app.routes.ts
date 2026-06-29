import { Routes } from '@angular/router';

export const routes: Routes = [
    { path: '', loadComponent: () => import('./Components/dashboard/dashboard.component').then(file => file.DashboardComponent)},
    { path: 'home', loadComponent: () => import('./Components/home/home.component').then((file) => file.HomeComponent) },
    { path: 'register', loadComponent: () => import('./Components/register/register.component').then((file) => file.RegisterComponent) },
];
