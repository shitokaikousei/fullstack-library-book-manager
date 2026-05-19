import { Component, Input } from '@angular/core';
import { Book } from '../book-data';
import { MaterialModule } from '../material/material-module';

@Component({
  selector: 'app-book-list',
  imports: [MaterialModule],
  templateUrl: './book-list.html',
  styleUrl: './book-list.scss',
})
export class BookList {
  @Input() books: Book[] = [];

  searchBook(title: string) {
    const query = encodeURIComponent(title);
    window.open(`https://www.google.com/search?q=${query} book`, '_blank');
  }
}
