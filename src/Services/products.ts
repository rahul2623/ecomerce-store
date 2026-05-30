import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Products {
  private apireq=inject(HttpClient);
  private baseurl="https://api.escuelajs.co/api/v1/products"

   getproducts():Observable<any>{
   return this.apireq.get(this.baseurl);
   }
   getProduct(productid:string): Observable<any>{
    return this.apireq.get(`${this.baseurl}/${productid}`)
   }
  
}
