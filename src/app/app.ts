import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar} from './components/navbar/navbar';
import {Footer} from './components/footer/footer';
import {Products} from './components/products/products';
import { Order } from './components/order/order';

@Component({
  selector: 'app-root',
  imports: [Navbar, Footer,  RouterOutlet],
  templateUrl: './app.html',
  standalone:true,
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('ang2');
}
