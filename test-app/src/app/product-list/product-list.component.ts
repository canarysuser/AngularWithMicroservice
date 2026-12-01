import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Product } from '../Models/product';
import { CurrencyPipe, DecimalPipe, LowerCasePipe, NgFor, NgIf, UpperCasePipe } from '@angular/common';
import { Category } from '../Models/caetgory';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [NgFor, UpperCasePipe, LowerCasePipe, CurrencyPipe, DecimalPipe],
  templateUrl: './product-list.component.html',
  styleUrl: './product-list.component.css'
})
export class ProductListComponent {

  @Input() listOfProducts:Product[]=[]; 
  @Input() listOfCategories:Category[]=[]; 
  @Output() viewSelected = new EventEmitter<{productId: number}>(); 
  @Output() changeCategory = new EventEmitter<{categoryId:string}>();


}
