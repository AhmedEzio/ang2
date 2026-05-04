import { Routes } from '@angular/router';
import { About } from './components/about/about';
import { Products } from './components/products/products';
import { Wildcard } from './components/wildcard/wildcard';
import { Order } from './components/order/order';
import { Home } from './components/home/home';
import { ProdDetails } from './components/prod-details/prod-details';
import { Login } from './components/login/login';
import { Signup } from './components/signup/signup';
import { InsertProduct } from './components/insert-product/insert-product';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  { path: 'home', component: Home },
  { path: 'about', component: About },
  { path: 'login', component: Login },
  { path: 'order', component: Order },
  { path: 'order/:idUrl', component: ProdDetails },
  { path: 'signup', component: Signup },

 
  { path: 'products', component: Products, canActivate: [authGuard] },


  { path: 'insertproduct', component: InsertProduct, canActivate: [authGuard] },

  { path: '**', component: Wildcard },
];
