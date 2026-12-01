import { Component, OnInit } from '@angular/core';
import { Product } from '../Models/product';
import { ProductService } from '../services/product.service';
import { RouterLink } from '@angular/router';
import { NgFor } from '@angular/common';
import { ProductApiService } from '../services/product-api.service';

@Component({
  selector: 'app-routed-list',
  standalone: true,
  imports: [RouterLink, NgFor],
  templateUrl: './routed-list.component.html',
  styleUrl: './routed-list.component.css'
})
export class RoutedListComponent implements OnInit {
  productList:Product[]=[];
  constructor(
    private service: ProductService,
    private apiService : ProductApiService
  ) { 

  }
  ngOnInit() { 
    //this.productList = this.service.getAll(); 
    this.apiService.getAllProducts().subscribe(
      (response)=>{ //fetch response from the server, 
        console.log(response); 
        this.productList = response; 
      }, 
      (err) => { //handle errors if any, while fetching 
        console.error(err); 
      }, 
      () => {  //completed, the operation has completed
        console.log('GetAllProducts() Done');
      }
    )
  }
}
