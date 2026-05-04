import { Injectable } from '@angular/core';
import { Iproduct } from '../models/iproduct';

@Injectable({
  providedIn: 'root',
})
export class StaticProd {
products:Iproduct[] ;

  constructor(){
     
      this.products = [
    {
      id: 1,
      name: 'dell',
      price: 1000,
      quantity: 0,
      imgUrl: "https://picsum.photos/300",
      catId: 1
    },
        {
      id: 2,
      name: 'dell2',
      price: 1000,
      quantity: 1,
      imgUrl: 'https://picsum.photos/300',
      catId: 1
    },
        {
      id: 3,
      name: 'phone',
      price: 1000,
      quantity: 2,
      imgUrl: 'https://picsum.photos/300',
      catId: 2
    },
        {
      id: 4,
      name: 'phon2',
      price: 1000,
      quantity: 15,
      imgUrl: 'https://picsum.photos/300',
      catId: 2
    },
        {
      id: 5,
      name: 'tap',
      price: 1000,
      quantity: 20,
      imgUrl: 'https://picsum.photos/300',
      catId: 3
    },
        {
      id: 6,
      name: 'dell',
      price: 1000,
      quantity: 25,
      imgUrl: 'https://picsum.photos/300',
      catId: 3
    },
  ];


  }

  getAllProd() :Iproduct[]{
    return this.products
  }

  getProdById(id:number):Iproduct | null{

    let foundedprd = this.products.find((prd)=>prd.id==id)
      
    return foundedprd ? foundedprd:null

  }


     getProdBycatId(catId:number):Iproduct[]{
             
          if (catId==0) {
            return this.products
          }
          else{
          return this.products.filter((prd)=>prd.catId==catId)}

     }


     getAllIds():number[]{  

      return  this.products.map((prd:Iproduct)=>prd.id)
}

}
