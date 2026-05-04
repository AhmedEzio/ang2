import { Component } from '@angular/core';
import { Iuser } from '../../models/iuser';
import { User } from '../../services/user';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-signup',
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './signup.html',
  styleUrl: './signup.css',
})
export class Signup {

 usersignup:Iuser={} as Iuser
constructor(private userserv:User){

}

  addnewUser() {


    
this.userserv.addnewUser(this.usersignup).subscribe((data)=>{
  console.log(data)
  
})
  }
}
