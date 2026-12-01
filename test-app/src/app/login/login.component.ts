import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth-service.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {

  constructor(
    private router: Router, 
    public authService: AuthService
  ) {

  }
  onSubmit(form: NgForm) {
    console.log('EmailId: ', form.value.emailId);
    console.log('Password: ', form.value.password);
    //call the API, validate the user, store the credentials into a 
    //local storage and then redirect the user to the Home page. 
   // sessionStorage.setItem('isLoggedIn', 'true');
    //browser supports 2 kinds of  data storages called 
    // LocalStorage - data can be stored for a longer period of time 
    // SessionStorage - temp storage as long as the user is on the site.
    //                - gets deleted when the user navigates out of the site
    //this.router.navigate(['/home']);
    this.authService.authenticate(
      form.value.emailId,
      form.value.password
    ).subscribe( 
      (response) =>{
        this.authService.emailId = response.emailId;
        this.authService.roleName = response.roleName;
        this.authService.token = response.token; 
        this.authService.isLoggedIn=true;
        sessionStorage.setItem('token', response.token);
        console.log(response);
        this.router.navigate(['/home']);
      }, 
      (err) => console.error(err), 
      ()=>console.log('Authentication completed.')
    );

  }
}
