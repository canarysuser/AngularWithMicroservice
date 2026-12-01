import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent {

  isCompleted: boolean = false; 
  taskStatus: string = "Pending"; 

  collection = [ 
    {id:1, name:'Capgemini'},
    {id:2, name:'Microsoft'},
    {id:3, name:'Oracle'},
  ]

  updateStatus() { 
    this.isCompleted = !this.isCompleted; 
    this.taskStatus = 
      this.taskStatus=='Pending'?"Completed": "Pending"; 
  }
}
