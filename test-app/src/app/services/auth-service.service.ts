import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { catchError, Observable, throwError } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {

  auth_url = "http://localhost:11500/api/accounts"; 
  validate_url="http://localhost:11500/api/accounts/validate"; 
  isLoggedIn: boolean = false; 
  token:string = ""; 
  emailId:string = ""; 
  roleName:string=""; 

  constructor(
    private httpClient: HttpClient
  ) { }
  authenticate(emailId: string, password: string) : Observable<AuthResponse> {
    var obj = JSON.stringify( {emailId:emailId, password: password}); 
    return this.httpClient.post<AuthResponse>(
      this.auth_url, 
      obj, 
      {headers: {'Content-Type':'application/json'}})
    .pipe(catchError(this.errorHandler)) ; 
  }
  errorHandler(err: HttpErrorResponse):Observable<any> {return throwError(err);}
  
}
export class AuthResponse { 
  constructor(
    public emailId: string, 
    public roleName:string,
    public token: string 
  )  { }
}