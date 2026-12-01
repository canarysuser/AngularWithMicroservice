import { Component, forwardRef } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { AppFooterComponent } from './app-footer/app-footer.component';
import { AppHeaderComponent } from './app-header/app-header.component';
import { ProductManagementComponent } from './product-management/product-management.component';
import { CategoryManagementComponent } from './category-management/category-management.component';
import { ProductHomeComponent } from './product-home/product-home.component';
import { LoginComponent } from './login/login.component';

@Component({
  selector: 'app-root',
  standalone: true, /* standalone - no additional config required.*/
  imports: [RouterOutlet,AppHeaderComponent, AppFooterComponent,
    // HomeComponent,
    // ProductManagementComponent,
    // CategoryManagementComponent, ProductHomeComponent, 
    // LoginComponent
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent {
  title = 'fisrt-app';
  appName = "Some Name";
}

