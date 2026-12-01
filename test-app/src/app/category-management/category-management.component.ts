import { Component } from '@angular/core';
import { Category } from '../Models/caetgory';

const categoriesArray: Category[] = [
  new Category(1, 'Markers', 'Description'),
  new Category(2, 'Stationeries', 'Description'),
  new Category(3, 'Others', 'Description'),
];

@Component({
  selector: 'app-category-management',
  standalone: true,
  imports: [],
  templateUrl: './category-management.component.html',
  styleUrl: './category-management.component.css'
})
export class CategoryManagementComponent {
  categoriesList: Category[] = categoriesArray; 
  
}
