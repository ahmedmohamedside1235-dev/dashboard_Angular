import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { ProductModel } from '../models/product.model';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ProductsServices {
  public http = inject(HttpClient);
  private URL = "https://semicode.tech/api/v1/dashboard/products";

  public getProduct() :Observable<ProductModel[]>{
    return this.http.get<ProductModel[]>(this.URL);
  }
}
