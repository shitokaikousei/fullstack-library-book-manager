import { Component, computed, signal } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Book, BookData, Bookstore } from '../book-data';
import { BookList } from '../book-list/book-list';
import { MaterialModule } from '../material/material-module';

@Component({
  selector: 'app-home',
  imports: [BookList, FormsModule, MaterialModule],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  protected readonly books = signal<Book[]>([]);
  protected readonly bookstores = signal<Bookstore[]>([]);
  protected readonly errorMessage = signal('');
  protected readonly adminMessage = signal('');
  protected readonly newBookTitle = signal('');
  protected readonly newBookSubtitle = signal('');
  protected readonly selectedBookToAddId = signal<number | null>(null);
  protected readonly selectedBookstoreId = signal<number | null>(null);
  protected readonly isAdmin = signal(this.getCurrentRole() === 'admin');
  protected readonly selectedBookstoreName = computed(() => {
    const selectedBookstore = this.bookstores().find(
      (bookstore) => bookstore.id === this.selectedBookstoreId(),
    );

    return selectedBookstore?.name ?? 'Alle Bucher sind hier';
  });
  protected readonly selectedBooks = computed<Book[]>(() => {
    const selectedBookstoreId = this.selectedBookstoreId();

    if (selectedBookstoreId === null) {
      return this.books();
    }

    return this.bookstores().find((bookstore) => bookstore.id === selectedBookstoreId)?.books ?? [];
  });
  protected readonly booksAvailableForSelectedBookstore = computed<Book[]>(() => {
    const selectedBookstoreId = this.selectedBookstoreId();

    if (selectedBookstoreId === null) {
      return [];
    }

    const selectedBookIds = new Set(this.selectedBooks().map((book) => book.id));

    return this.books().filter((book) => !selectedBookIds.has(book.id));
  });

  constructor(
    private readonly bookData: BookData,
    private readonly router: Router,
  ) {
    this.loadBookstores();
  }

  protected selectBookstore(bookstoreId: number) {
    this.selectedBookstoreId.set(bookstoreId);
    this.selectedBookToAddId.set(null);
    this.adminMessage.set('');
  }

  protected showAllBooks() {
    this.selectedBookstoreId.set(null);
    this.selectedBookToAddId.set(null);
    this.adminMessage.set('');
  }

  protected createBook() {
    this.adminMessage.set('');

    this.bookData
      .createBook({
        title: this.newBookTitle(),
        subtitle: this.newBookSubtitle(),
        published: true,
      })
      .subscribe({
        next: () => {
          this.newBookTitle.set('');
          this.newBookSubtitle.set('');
          this.adminMessage.set('Buch wurde hinzugefügt');
          this.loadBookstores();
        },
        error: (error: unknown) => {
          this.adminMessage.set(this.getErrorMessage(error));
        },
      });
  }

  protected deleteBook(bookId: number) {
    this.adminMessage.set('');

    this.bookData.deleteBook(bookId).subscribe({
      next: () => {
        this.adminMessage.set('Buch wurde gelöscht');
        this.loadBookstores();
      },
      error: (error: unknown) => {
        this.adminMessage.set(this.getErrorMessage(error));
      },
    });
  }

  protected addSelectedBookToBookstore() {
    const selectedBookstoreId = this.selectedBookstoreId();
    const selectedBookToAddId = this.selectedBookToAddId();

    if (selectedBookstoreId === null || selectedBookToAddId === null) {
      this.adminMessage.set('Bitte ein Buch auswählen');
      return;
    }

    this.adminMessage.set('');

    this.bookData.addBookToBookstore(selectedBookstoreId, selectedBookToAddId).subscribe({
      next: () => {
        this.selectedBookToAddId.set(null);
        this.adminMessage.set('Buch wurde zur Buchhandlung hinzugefügt');
        this.loadBookstores();
      },
      error: (error: unknown) => {
        this.adminMessage.set(this.getErrorMessage(error));
      },
    });
  }

  protected removeBookFromBookstore(bookId: number) {
    const selectedBookstoreId = this.selectedBookstoreId();

    if (selectedBookstoreId === null) {
      return;
    }

    this.adminMessage.set('');

    this.bookData.removeBookFromBookstore(selectedBookstoreId, bookId).subscribe({
      next: () => {
        this.adminMessage.set('Buch wurde aus der Buchhandlung entfernt');
        this.loadBookstores();
      },
      error: (error: unknown) => {
        this.adminMessage.set(this.getErrorMessage(error));
      },
    });
  }

  protected logout() {
    localStorage.removeItem('account');
    void this.router.navigate(['/']);
  }

  private loadBookstores() {
    this.bookData.getBooks().subscribe({
      next: (books) => {
        this.books.set(books);
      },
      error: (error: unknown) => {
        this.errorMessage.set(this.getErrorMessage(error));
      },
    });

    this.bookData.getBookstores().subscribe({
      next: (bookstores) => {
        this.bookstores.set(bookstores);
      },
      error: (error: unknown) => {
        this.errorMessage.set(this.getErrorMessage(error));
      },
    });
  }

  private getErrorMessage(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      const response = error.error as { message?: string };

      if (response?.message) {
        return response.message;
      }

      if (error.status === 401) {
        return '401 Unauthorized';
      }
    }

    return 'Die Daten konnten nicht geladen werden';
  }

  private getCurrentRole(): string | undefined {
    const account = localStorage.getItem('account');

    if (!account) {
      return undefined;
    }

    try {
      return (JSON.parse(account) as { role?: string }).role;
    } catch {
      return undefined;
    }
  }
}
