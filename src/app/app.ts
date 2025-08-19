import { Component } from '@angular/core';
import { LowerCasePipe,UpperCasePipe,CurrencyPipe,DatePipe } from '@angular/common';
import { FactorialPipe } from './factorial-pipe';

@Component({
  selector: 'app-root', 
  standalone: true,
  imports: [FactorialPipe,LowerCasePipe, UpperCasePipe,CurrencyPipe,DatePipe],   // Root selector used in index.html
  templateUrl: './app.html', // Linked template
  styleUrls: ['./app.css']   // Linked CSS
})
export class App {
  title = 'ABC Automobiles';
  companyContact = '9876543210';
  carName = 'Tesla Model S';
  carPrice = 85000;
  carMileage = '396 miles';
  name = 'John Doe';
  date = new Date();
  amount=123;
  
}
