import { Injectable } from '@angular/core';
import { Observable, map } from 'rxjs';
import { Iproduct } from '../models/iproduct';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Icategory } from '../models/icategory';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class ProuctsDynamc {
  private headers = {
    headers: new HttpHeaders({ 'Content-Type': 'application/json' }),
  };

  constructor(private http: HttpClient) {}

  getallProd(): Observable<Iproduct[]> {
    return this.http.get<Iproduct[]>(`${environment.baseUrl}products`);
  }

  getprodById(id: number): Observable<Iproduct> {
    return this.http.get<Iproduct>(`${environment.baseUrl}products/${id}`);
  }

  getAllCategories(): Observable<Icategory[]> {
    return this.http.get<Icategory[]>(`${environment.baseUrl}categories`);
  }

  getProductsByCatId(catId: number): Observable<Iproduct[]> {
    if (catId == 0) {
      return this.getallProd();
    }
    return this.http.get<Iproduct[]>(
      `${environment.baseUrl}products?catId=${catId}`
    );
  }

 
  addProduct(product: Iproduct): Observable<Iproduct> {
    return this.http.post<Iproduct>(
      `${environment.baseUrl}products`,
      product,
      this.headers
    );
  }

  
  updateProduct(product: Iproduct): Observable<Iproduct> {
    return this.http.put<Iproduct>(
      `${environment.baseUrl}products/${product.id}`,
      product,
      this.headers
    );
  }

  
  deleteProduct(id: number): Observable<any> {
    return this.http.delete(`${environment.baseUrl}products/${id}`);
  }
}
