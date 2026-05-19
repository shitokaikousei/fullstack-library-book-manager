import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Book {
  id: number;
  title: string;
  subtitle: string;
}

export interface CreateBook {
  title: string;
  subtitle: string;
  isbn?: number;
  published?: boolean;
}

export interface Bookstore {
  id: number;
  name: string;
  books: Book[];
}

@Injectable({
  providedIn: 'root',
})
export class BookData {
  constructor(private http: HttpClient) {}

  getBooks(): Observable<Book[]> {
    return this.http.get<Book[]>('http://localhost:3000/books', {
      headers: this.getAuthHeaders(),
    });
  }

  getBookstores(): Observable<Bookstore[]> {
    return this.http.get<Bookstore[]>('http://localhost:3000/books/bookstores', {
      headers: this.getAuthHeaders(),
    });
  }

  createBook(book: CreateBook): Observable<Book> {
    return this.http.post<Book>('http://localhost:3000/books', book, {
      headers: this.getAuthHeaders(),
    });
  }

  deleteBook(bookId: number): Observable<Book> {
    return this.http.delete<Book>(`http://localhost:3000/books/${bookId}`, {
      headers: this.getAuthHeaders(),
    });
  }

  addBookToBookstore(bookstoreId: number, bookId: number): Observable<Bookstore> {
    return this.http.post<Bookstore>(
      `http://localhost:3000/books/bookstores/${bookstoreId}/books/${bookId}`,
      {},
      { headers: this.getAuthHeaders() },
    );
  }

  removeBookFromBookstore(bookstoreId: number, bookId: number): Observable<Bookstore> {
    return this.http.delete<Bookstore>(
      `http://localhost:3000/books/bookstores/${bookstoreId}/books/${bookId}`,
      { headers: this.getAuthHeaders() },
    );
  }

  private getAuthHeaders(): HttpHeaders {
    const account = localStorage.getItem('account');

    if (!account) {
      return new HttpHeaders();
    }

    let token: string | undefined;

    try {
      token = (JSON.parse(account) as { token?: string }).token;
    } catch {
      token = undefined;
    }

    return token ? new HttpHeaders({ Authorization: `Bearer ${token}` }) : new HttpHeaders();
  }
}
