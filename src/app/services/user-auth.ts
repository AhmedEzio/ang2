import { Injectable, signal } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserAuth {

 
  //  BehaviorSubject 
  

  // private userBehav: BehaviorSubject<boolean> = new BehaviorSubject<boolean>(false);

  // login() {
  //   localStorage.setItem('token', 'abc');
  //   this.userBehav.next(true);
  // }

  // logout() {
  //   localStorage.removeItem('token');
  //   this.userBehav.next(false);
  // }

  // methodSubject() {
  //   return this.userBehav;
  // }


  //  Signals

  isLoggedSignal = signal<boolean>(false);

  constructor() {
 
    this.isLoggedSignal.set(this.getlogged());
  }

  login() {
    localStorage.setItem('token', 'abc');
    this.isLoggedSignal.set(true);
  }

  logout() {
    localStorage.removeItem('token');
    this.isLoggedSignal.set(false);
  }

  getlogged(): boolean {
    return !!localStorage.getItem('token');
  }
}
