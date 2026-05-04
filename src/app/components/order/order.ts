import { Component, OnInit } from '@angular/core';
import { Icategory } from '../../models/icategory';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Products } from '../products/products';
import { Iproduct } from '../../models/iproduct';
import { ProuctsDynamc } from '../../services/proucts-dynamc';

@Component({
  selector: 'app-order',
  imports: [FormsModule, CommonModule, Products],
  templateUrl: './order.html',
  styleUrl: './order.css',
})
export class Order implements OnInit {
  category: Icategory[] = [];
  selectid: number = 0;
  prdlist: Iproduct[] = [];

  constructor(private _ProuctsDynamc: ProuctsDynamc) {}

  ngOnInit(): void {
    this._ProuctsDynamc.getAllCategories().subscribe((data) => {
      this.category = data;
    });
  }


  onCategoryChange(value: any) {
    this.selectid = +value;
  }

  addtocartParent(prd: Iproduct) {
    let obj = this.prdlist.find((items: Iproduct) => items.id == prd.id);
    if (obj) {
      obj.quantity++;
    } else {
      this.prdlist.push({ ...prd, quantity: 1 });
    }
  }

  del(prd: Iproduct) {
    if (prd.quantity > 1) {
      prd.quantity--;
    } else {
      this.prdlist = this.prdlist.filter((item) => item.id != prd.id);
    }
  }
}
