import { NgIf } from '@angular/common';
import { AfterContentChecked, AfterRenderOptions, Component, inject, OnChanges, OnInit, SimpleChanges } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../services/auth-service.service';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [RouterLink, NgIf],
  templateUrl: './app-header.component.html',
  styleUrl: './app-header.component.css'
})
export class AppHeaderComponent {
  isLoggedIn: boolean = false; 
  public authService = inject(AuthService); 
  constructor( 
    private router: Router  ) { 
    
  }

  logout() { 
    //this.sessionStorage.removeItem('isLoggedIn');
    this.authService.token="";
    this.authService.emailId="";
    this.authService.roleName="";
    sessionStorage.removeItem("token");
    this.router.navigate([]);
  }
}
