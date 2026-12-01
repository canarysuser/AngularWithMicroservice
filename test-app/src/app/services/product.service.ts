import { Injectable } from '@angular/core';
import { Product } from '../Models/product';

const productsArray: Product[] = [
  new Product(11, 'Markers', 10, 100, true, 1),
  new Product(12, 'Glues', 16, 200, false, 2),
  new Product(13, 'Sticky Notes', 29, 300, true, 1),
  new Product(14, 'Pencils', 90, 400, false, 2),
  new Product(15, 'Whiteboards', 11, 500, true, 3),
];

@Injectable({
  providedIn: 'root' //for the entire application 
})
export class ProductService {
  productList: Product[] = productsArray; 
  constructor() { }
  getAll() { 
    return this.productList; 
  }
  getById(productId: number) : Product | null { 
    var filteredList = this.productList.filter(
      x=>x.productId===productId
    ); 
    if(filteredList.length)
      return filteredList[0];
    else 
      return null;
  }
  getByCategoryId(categoryId: number) : Product[] { 
    if(categoryId==0) return this.productList; 
    var filteredList = this.productList.filter(
      x=>x.categoryId==categoryId
    );
    return filteredList.length 
        ? filteredList 
        : this.productList;
  }

}
