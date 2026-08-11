import { Routes } from '@angular/router';
import { Signup } from './features/signup/signup';
import { Login } from './features/login/login';
import { Dashboard } from './features/dashboard/dashboard';
import { authGuard, canMatchAuthGuard } from './core/guards/auth.guard';
import { customerResolver } from './core/resolvers/customer.resolver';
import { productResolver } from './core/resolvers/product.resolver';

export const routes: Routes = [
  { path: 'login', component: Login },
  { path: 'signup', component: Signup },
  { path: 'dashboard', component: Dashboard, canActivate: [authGuard] },
  {
    path: 'customers',
    loadComponent: () => import('./features/customers/customer-list/customer-list').then(m => m.CustomerList),
    resolve: { customerData: customerResolver },
    canMatch: [canMatchAuthGuard],
    canActivate: [authGuard]
  },
  {
    path: 'customers/create',
    loadComponent: () => import('./features/customers/customer-create/customer-create').then(m => m.CustomerCreate),
    canMatch: [canMatchAuthGuard],
    canActivate: [authGuard]
  },
  {
    path: 'products',
    loadComponent: () => import('./features/products/product-list/product-list').then(m => m.ProductList),
    resolve: { productData: productResolver },
    canMatch: [canMatchAuthGuard],
    canActivate: [authGuard]
  },
  {
    path: 'products/create',
    loadComponent: () => import('./features/products/product-create/product-create').then(m => m.ProductCreate),
    canMatch: [canMatchAuthGuard],
    canActivate: [authGuard]
  },
  { path: '', redirectTo: 'dashboard', pathMatch: 'full' },
  { path: '**', redirectTo: 'dashboard' }
];
