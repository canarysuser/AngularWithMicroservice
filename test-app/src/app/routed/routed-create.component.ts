import { Component, OnInit } from '@angular/core';
import { Product } from '../Models/product';
import { RoutedProductComponent } from './routed-product.component';
import { Router, RouterLink } from '@angular/router';
import { ProductApiService } from '../services/product-api.service';

@Component({
  selector: 'app-routed-create',
  standalone: true,
  imports: [RoutedProductComponent, RouterLink],
  templateUrl: './routed-create.component.html',
  styleUrl: './routed-create.component.css'
})
export class RoutedCreateComponent implements OnInit{
  model!:Product; 
  constructor(
    private router: Router,
    private apiService: ProductApiService
  ) { }
  ngOnInit() { 
    this.model = new Product(0, '', 0, 0, false, 1);
  }
  onSubmit (obj: Product) { 
    this.apiService.createProduct(obj).subscribe(
      (response)=>{
        console.log(response);
        if(response==true)
          this.router.navigate(['/routed/list'])
      },
      (err) => console.log(err), 
      ()=> console.log('done')
    );
  }
}
