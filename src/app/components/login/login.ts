import { Component } from '@angular/core';
import { UserAuth } from '../../services/user-auth';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
  email: string = '';
  password: string = '';
  errorMsg: string = '';

  constructor(private userAuth: UserAuth, private router: Router) {

           //   this.userAuth.methodSubject().subscribe((data) => {
    //   this.isLoggedIn = data;
    // });

  }



  
  

  //Signal
  get isLoggedIn() {
    return this.userAuth.isLoggedSignal();
  }

  login() {
    if (this.email && this.password) {
      this.userAuth.login();
      this.errorMsg = '';
      this.router.navigate(['/order']);
    } else {
      this.errorMsg = 'Please enter email and password';
    }
  }

  logout() {
    this.userAuth.logout();
    this.router.navigate(['/home']);
  }
}
