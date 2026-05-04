import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class NotiServices {
  notifications: string[];

  constructor() {
    this.notifications = [
      'tawfik send you messages',
      'ahmed call you',
      "",
      "end messages "
    ];
  }

  getnotifications(): Observable<string> {
    return new Observable((observer) => {
      let counter = 0;

     let notificationInterval =setInterval(() => {
         console.log("test");
         
        if (counter == this.notifications.length) {
          observer.complete();
          return;
        }

        if (this.notifications[counter] == '') {
          observer.error('this notifications is empty');
          return;
        }

        observer.next(this.notifications[counter]);
        counter++;
      }, 2000);

          return {
      unsubscribe:()=>{
           
        clearInterval(notificationInterval)
      }
    }

    });



  }
}