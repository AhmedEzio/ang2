import { Component, OnInit } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ProuctsDynamc } from '../../services/proucts-dynamc';
import { Icategory } from '../../models/icategory';

@Component({
  selector: 'app-insert-product',
  imports: [ReactiveFormsModule, CommonModule],
  templateUrl: './insert-product.html',
  styleUrl: './insert-product.css',
})
export class InsertProduct implements OnInit {
  categories: Icategory[] = [];
  successMsg: string = '';
  errorMsg: string = '';

  // Reactive Form
  insertForm = new FormGroup({
    name: new FormControl('', [Validators.required, Validators.minLength(2)]),
    price: new FormControl<number | null>(null, [Validators.required, Validators.min(1)]),
    quantity: new FormControl<number | null>(null, [Validators.required, Validators.min(0)]),
    imgUrl: new FormControl('', [Validators.required]),
    catId: new FormControl<number | null>(null, [Validators.required]),
  });

  constructor(private _prodService: ProuctsDynamc, private router: Router) {}

  ngOnInit(): void {
    this._prodService.getAllCategories().subscribe((data) => {
      this.categories = data;
    });
  }


  get name() { return this.insertForm.get('name'); }
  get price() { return this.insertForm.get('price'); }
  get quantity() { return this.insertForm.get('quantity'); }
  get imgUrl() { return this.insertForm.get('imgUrl'); }
  get catId() { return this.insertForm.get('catId'); }

  onSubmit() {
    if (this.insertForm.invalid) return;

    const newProduct = this.insertForm.value as any;

    this._prodService.addProduct(newProduct).subscribe({
      next: (data) => {
        this.successMsg = ' Product added successfully!';
        this.errorMsg = '';
        setTimeout(() => {
          this.router.navigate(['/order']); 
        }, 1500);
      },
      error: (err) => {
        this.errorMsg = ' Failed to add product. Please try again.';
      },
    });
  }
}
