import { HttpClient, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';
import { Product } from '../Models/product';
import { AuthService } from './auth-service.service';

@Injectable({
  providedIn: 'root'
})
export class ProductApiService {
  constructor(
    private httpClient: HttpClient,
    private authService: AuthService
  ) { }
  baseUrl = "http://localhost:11000/api/products"; 
  //import { Observable } from "rxjs"; 
  getTokenHeader() { 
    return { 
      'Content-Type': 'application/json', 
      'Authorization': `Bearer ${sessionStorage.getItem('token')}`
    }
  }
  getAllProducts() : Observable<Product[]> {
    let url:string = `${this.baseUrl}/list`;
    console.log(this.getTokenHeader())
    return this.httpClient.get<Product[]>(
      url,
      {headers: this.getTokenHeader()}
     ).pipe(
      catchError(this.errorHandler)
     ); 
  }
  getProductById(productId: number) : Observable<Product> { 
    let url:string = `${this.baseUrl}/${productId}`;
    return this.httpClient.get<Product>(url);
  }
  getProductsByCategory(categoryId: number) : Observable<Product[]> {
    let url:string=`${this.baseUrl}/categories/${categoryId}`; 
    return this.httpClient.get<Product[]>(url); 
  }
  updateProduct(item: Product) : Observable<boolean> { 
    let url: string=`${this.baseUrl}/update/${item.productId}`; 
    let body = JSON.stringify(item); 
    let headers:HttpHeaders = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization':'Bearer token'
    });
    return this.httpClient
    .put<boolean>( url, body, {headers: headers} )
    .pipe(
      catchError(this.errorHandler)
    )
  }
  createProduct(item: Product) : Observable<boolean>{ 
    let url: string=`${this.baseUrl}/create`; 
    let body = JSON.stringify(item); 
    let headers:HttpHeaders = new HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization':'Bearer token'
    });
    return this.httpClient
    .post<boolean>( url, body, {headers: headers} )
    .pipe(
      catchError(this.errorHandler)
    )
  }
  deleteProduct(productId: number) : Observable<boolean> { 
    return this.httpClient.delete<boolean>(
      `${this.baseUrl}/${productId}`
    ).pipe(
      catchError(this.errorHandler)
    )
  }

  errorHandler(err: HttpErrorResponse): Observable<any> { 
    return throwError(err);
  }


}
