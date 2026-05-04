import { Component, OnDestroy, OnInit } from '@angular/core';
import { NotiServices } from '../../services/noti-services/noti-services';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-home',
  imports: [],
  templateUrl: './home.html',
  styleUrl: './home.css',
})
export class Home  implements OnInit ,OnDestroy {
  sub!:Subscription
 
  constructor(private notiServuces:NotiServices){
 


  }


      ngOnInit(): void {
      
  //   this.notiServuces.getnotifications().subscribe((notiServuces)=>{
     
  //   console.log(notiServuces);
    
  //  })
       
    this.sub=  this.notiServuces.getnotifications().subscribe({
        next:(notifications)=>{console.log(notifications);
        },

        error:(err)=>{console.log(err);
        },
        complete:()=>{console.log("notifications is completeted");
        }
      }

    )
           
    }


    ngOnDestroy(): void {
      this.sub.unsubscribe()
      
    }

}
