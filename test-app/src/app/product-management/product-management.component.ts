import { Component } from '@angular/core';
import { Product } from '../Models/product';
import { Category } from '../Models/caetgory';
import { filter } from 'rxjs';

const productsArray: Product[] = [
  new Product(11, 'Markers', 10, 100, true, 1),
  new Product(12, 'Glues', 16, 200, false, 2),
  new Product(13, 'Sticky Notes', 29, 300, true, 1),
  new Product(14, 'Pencils', 90, 400, false, 2),
  new Product(15, 'Whiteboards', 11, 500, true, 3),
];

const categoriesArray: Category[] = [
  new Category(1, 'Markers', 'Description'),
  new Category(2, 'Stationeries', 'Description'),
  new Category(3, 'Others', 'Description'),
];


@Component({
  selector: 'app-product-management',
  standalone: true,
  imports: [],
  templateUrl: './product-management.component.html',
  styleUrl: './product-management.component.css'
})
export class ProductManagementComponent {
  //properties 
  productList: Product[] = productsArray; 
  categoryList: Category[] = categoriesArray;
  showMsgDiv:boolean = false;

  searchProducts(categoryId:string) { 
    if(categoryId=="0") { 
      this.productList = productsArray;  //reset the list
      this.showMsgDiv=false;
    } else {
      var filteredProducts = productsArray.filter(
        x=>x.categoryId==parseInt(categoryId)
      ); 
      if(filteredProducts.length) {
        this.productList = filteredProducts;
        this.showMsgDiv=false;
      }
      else {
        this.productList = [];
        this.showMsgDiv=true;
      }
    }
  }
}
