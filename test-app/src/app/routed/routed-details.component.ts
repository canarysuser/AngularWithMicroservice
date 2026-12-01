import { Component, OnInit } from '@angular/core';
import { Product } from '../Models/product';
import { RoutedProductComponent } from './routed-product.component';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductService } from '../services/product.service';
import { ProductApiService } from '../services/product-api.service';

@Component({
  selector: 'app-routed-details',
  standalone: true,
  imports: [RoutedProductComponent, RouterLink],
  templateUrl: './routed-details.component.html',
  styleUrl: './routed-details.component.css'
})
export class RoutedDetailsComponent implements OnInit {
  model:Product=new Product(0,'',0,0,false,0);
  isReadonly:boolean = false; 
  
  constructor( 
    private activeRoute : ActivatedRoute, 
    private router: Router, 
    private service: ProductService,
    private apiService: ProductApiService
  ) { 

  }
  ngOnInit() { 
    let id = this.activeRoute.snapshot.params['id'];
    //this.model = this.service.getById(parseInt(id))!; 
    this.apiService.getProductById(parseInt(id))
    .subscribe(
      (response) => {
        this.model = response;
        console.log(this.model);
      },
      (err) => console.error(err), 
      () => console.log("GetByProductId done")
    );
  }

}
// URL:  http://localhost:4200/routed/1