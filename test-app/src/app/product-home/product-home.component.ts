import { Component } from '@angular/core';
import { ProductListComponent } from '../product-list/product-list.component';
import { Product } from '../Models/product';
import { Category } from '../Models/caetgory';
import { ProductService } from '../services/product.service';
import { ProductDetailComponent } from '../product-detail/product-detail.component';
import { TitleStrategy } from '@angular/router';

const categoriesArray: Category[] = [
  new Category(1, 'Markers', 'Description'),
  new Category(2, 'Stationeries', 'Description'),
  new Category(3, 'Others', 'Description'),
];

@Component({
  selector: 'app-product-home',
  standalone: true,
  imports: [ProductListComponent, ProductDetailComponent],
  templateUrl: './product-home.component.html',
  styleUrl: './product-home.component.css'
})
export class ProductHomeComponent {

  productList: Product[] = []; 
  categoryList: Category[] = categoriesArray; 
  selectedProduct: Product=<Product>{}; 

  constructor(
    /*Inject the Product Service */ 
    private service: ProductService
  ) { 
    this.productList = this.service.getAll(); 
    console.log(this.productList);
  }
  viewProduct(productId: number) { 
    console.log('ViewProduct, ', productId);
    var item = this.service.getById(productId); 
    if(item) 
      this.selectedProduct = item; 
    else 
      this.selectedProduct = <Product>{}; 
    this.selectedProduct = item ? item : <Product>{}; 
   }
  updateProduct(item: Product ) {  }
  deleteProduct(productId: any) { }
   filterProducts(categoryId: string) {
    var products = this.service.getByCategoryId(parseInt(categoryId)); 
    this.productList=products ?? this.service.getAll(); 
   }
}
