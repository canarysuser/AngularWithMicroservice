import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChange, SimpleChanges } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Product } from '../Models/product';
import { NgClass } from '@angular/common';

@Component({
  selector: 'app-routed-product',
  standalone: true,
  imports: [ReactiveFormsModule, NgClass],
  templateUrl: './routed-product.component.html',
  styleUrl: './routed-product.component.css'
})
export class RoutedProductComponent implements OnInit, OnChanges {
  productForm!: FormGroup;
  @Input() isReadOnly:boolean = false; 
  @Input() model: Product=new Product(0,'',0,0,false,0); 
  @Output() submitChanges = new EventEmitter<{model:Product}>()!; 
  
  ngOnChanges(changes: SimpleChanges){
    this.model = changes['model'].currentValue;
    this.productForm?.patchValue({
      ['fcProductId']: this.model.productId,
      ['fcProductName']: this.model.productName,
      ['fcUnitPrice']: this.model.unitPrice,
      ['fcUnitsInStock']: this.model.unitsInStock,
      ['fcDiscontinued']: this.model.discontinued
    });
  }
  constructor(
    private fb:FormBuilder
  ) { }

  ngOnInit() {  //LIfecycle methods
    this.productForm = this.fb.group({
      fcProductId: new FormControl(this.model.productId),
      fcProductName: new FormControl(this.model.productName),
      fcUnitPrice: new FormControl(this.model.unitPrice),
      fcUnitsInStock: new FormControl(this.model.unitsInStock),
      fcDiscontinued: new FormControl(this.model.discontinued)
    });
    console.log('ProductComponent', this.model)
  }

  
  get theControls() { return this.productForm?.controls }

  onSubmit() { 
    //TODO: extract values from formcontrol and update the model.
    this.model.productName = this.theControls['fcProductName'].value;
    this.model.unitPrice = 
      parseFloat(this.theControls['fcUnitPrice'].value);
    this.model.unitsInStock = 
      parseInt(this.theControls['fcUnitsInStock'].value);
    this.model.discontinued = 
      this.theControls['fcDiscontinued'].value;
    this.model.categoryId=1;
    this.submitChanges.emit({model: this.model});
  }
}
