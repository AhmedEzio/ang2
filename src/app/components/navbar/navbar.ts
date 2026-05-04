import { Component, effect } from '@angular/core';
import { RouterLink } from '@angular/router';
import { UserAuth } from '../../services/user-auth';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-navbar',
  imports: [RouterLink, CommonModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.css',
})
export class Navbar {
  isuserlogged: boolean = false;

  constructor(private userAuth: UserAuth) {

   
    //  BehaviorSubject 
   

    // this.userAuth.methodSubject().subscribe((data) => {
    //   this.isuserlogged = data;
    // });

  
    // Signals


    // Signal
    effect(() => {
      this.isuserlogged = this.userAuth.isLoggedSignal();
    });
  }

  logout() {
    this.userAuth.logout();
  }
}
