import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

export interface StrProduct {
  id: number;
  title: string;
  price: number;
  description: string;
  category: {
    id: number;
    name: string;
    image: string;
  };
  images: string[];
}

@Injectable({
  providedIn: 'root',
})
export class Products {
  private apireq = inject(HttpClient);
  private baseurl = 'https://api.escuelajs.co/api/v1/products';

  getproducts(): Observable<StrProduct[]> {
    return this.apireq.get<StrProduct[]>(this.baseurl);
    
  }

  getProduct(productid: string): Observable<StrProduct> {
    return this.apireq.get<StrProduct>(`${this.baseurl}/${productid}`);
  }
}
