import { Component } from '@angular/core';
import { BOOKS } from './data/books';
import { LoaderService } from './core/loader.service';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
 books = BOOKS

 constructor(public loader: LoaderService) {}

}
