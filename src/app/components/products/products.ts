import { ChangeDetectorRef, Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges } from '@angular/core';
import { Iproduct } from '../../models/iproduct';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { Home } from '../../models/home';
import { Highlight } from '../../directives/highlight';
import { CreditPipe } from '../../pipe/credit-pipe';
import { Change } from '../../directives/change';
import { StaticProd } from '../../services/static-prod';
import { RouterModule } from '@angular/router';
import { ProuctsDynamc } from '../../services/proucts-dynamc';

@Component({
  selector: 'app-products',
  imports: [CommonModule, FormsModule, ReactiveFormsModule, Highlight, CreditPipe, Change, RouterModule],
  templateUrl: './products.html',
  styleUrl: './products.css',
})
export class Products implements OnChanges, OnInit {
  prophome: Home;
  products!: Iproduct[];
  filteredprd!: Iproduct[];

  totalprice: number = 0;
  today = new Date();
  cardNumber: string = '0000000000000000';


  @Input() recievedCatId: any = 0;
  @Output() prdEvent: EventEmitter<Iproduct> = new EventEmitter<Iproduct>();

  selectedProduct: Iproduct | null = null;
  editForm!: FormGroup;
  successMsg: string = '';

  constructor(
    private _StaticProd: StaticProd,
    private _ProuctsDynamc: ProuctsDynamc,
    private cdr: ChangeDetectorRef
  ) {
    this.prophome = new Home('tawfikStore', 'https://picsum.photos/300', ['egy,ksa']);
  }

  ngOnInit(): void {
    this.loadProducts();
  }


  ngOnChanges(changes: SimpleChanges): void {
    if (changes['recievedCatId']) {
      this.loadProducts();
    }
  }

  loadProducts() {
  
    const catId = +this.recievedCatId || 0;
    this._ProuctsDynamc.getProductsByCatId(catId).subscribe((data) => {
      this.products = data;
      this.filteredprd = data;
    });
  }

  buy(count: string, price: number, prod: Iproduct) {
    this.totalprice = +count * price;
    if (prod.quantity > 0) prod.quantity--;
  }

  addtocartChild(prd: Iproduct) {
    this.prdEvent.emit(prd);
  }

  openEditModal(prd: Iproduct) {
    this.selectedProduct = { ...prd };
    this.editForm = new FormGroup({
      name: new FormControl(prd.name, [Validators.required, Validators.minLength(2)]),
      price: new FormControl(prd.price, [Validators.required, Validators.min(1)]),
      quantity: new FormControl(prd.quantity, [Validators.required, Validators.min(0)]),
      imgUrl: new FormControl(prd.imgUrl),
      catId: new FormControl(prd.catId, [Validators.required]),
    });
  }

  saveEdit() {
    if (!this.selectedProduct || this.editForm.invalid) return;
    const updatedProduct: Iproduct = { ...this.selectedProduct, ...this.editForm.value };
    this._ProuctsDynamc.updateProduct(updatedProduct).subscribe({
      next: () => {
        const index = this.filteredprd.findIndex((p) => p.id === updatedProduct.id);
        if (index !== -1) {
          this.filteredprd[index] = updatedProduct;
          this.filteredprd = [...this.filteredprd];
        }
        this.selectedProduct = null;
        this.showSuccess(' Product updated successfully!');
      },
      error: () => alert('❌ Failed to update product.'),
    });
  }

  deleteProduct(prd: Iproduct) {
    if (!confirm(`Are you sure you want to delete "${prd.name}"?`)) return;
    this._ProuctsDynamc.deleteProduct(prd.id).subscribe({
      next: () => {
        this.filteredprd = this.filteredprd.filter((p) => p.id !== prd.id);
        this.showSuccess(' Product deleted successfully!');
      },
      error: () => alert('❌ Failed to delete product.'),
    });
  }

  showSuccess(msg: string) {
    this.successMsg = msg;
    setTimeout(() => (this.successMsg = ''), 3000);
  }

  closeModal() {
    this.selectedProduct = null;
  }
}
