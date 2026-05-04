import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Iuser } from '../models/iuser';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class User {
 
httpHeadres={}

  constructor( private http:HttpClient){
    this.httpHeadres={
      headers:new HttpHeaders({
       'Content-Type':'application/json'
      })
    }

  }

  addnewUser(newUser:Iuser):Observable<Iuser>{
    
    return this.http.post<Iuser>(`${environment.baseUrl}users`,newUser,this.httpHeadres)

  }

}
