import { Component, OnInit } from '@angular/core';
import { RoutedProductComponent } from './routed-product.component';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { Product } from '../Models/product';
import { ProductService } from '../services/product.service';
import { ProductApiService } from '../services/product-api.service';

@Component({
  selector: 'app-routed-update',
  standalone: true,
  imports: [RoutedProductComponent, RouterLink],
  templateUrl: './routed-update.component.html',
  styleUrl: './routed-update.component.css'
})
export class RoutedUpdateComponent implements OnInit {
  model:Product = new Product(101, 'Sample Product', 0, 0, false,1);
  isReadonly:boolean = false; 
  
  constructor( 
    private activeRoute : ActivatedRoute, 
    private router: Router, 
    private service: ProductService,
    private apiService: ProductApiService
  ) { 

  }
  ngOnInit() { 
    //let id = this.activeRoute.snapshot.params['id'];
    //this.model = this.service.getById(parseInt(id))!; 
    let id = this.activeRoute.snapshot.params['id'];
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
  onSubmit (obj: Product) { 
    this.apiService.updateProduct(obj).subscribe(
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
