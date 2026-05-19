import { HttpErrorResponse } from '@angular/common/http';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthData, AccountRole, AuthCredentials } from './auth-data';

type AuthMode = 'login' | 'register';

@Component({
  selector: 'app-auth-page',
  imports: [FormsModule],
  templateUrl: './auth-page.html',
  styleUrl: './auth-page.scss',
})
export class AuthPage {
  protected readonly mode = signal<AuthMode>('login');
  protected readonly username = signal('');
  protected readonly password = signal('');
  protected readonly confirmPassword = signal('');
  protected readonly role = signal<AccountRole>('user');
  protected readonly errorMessage = signal('');
  protected readonly isLoading = signal(false);
  protected readonly showPassword = signal(false);

  constructor(
    private readonly authData: AuthData,
    private readonly router: Router,
  ) {}

  protected setMode(mode: AuthMode) {
    this.mode.set(mode);
    this.errorMessage.set('');
  }

  protected togglePasswordVisibility() {
    this.showPassword.update((isVisible) => !isVisible);
  }

  protected submit() {
    if (this.mode() === 'register' && this.password() !== this.confirmPassword()) {
      this.errorMessage.set('Die Passwörter stimmen nicht überein');
      return;
    }

    const credentials: AuthCredentials = {
      username: this.username().trim(),
      password: this.password(),
    };

    if (this.mode() === 'register') {
      credentials.role = this.role();
      credentials.confirmPassword = this.confirmPassword();
    }

    this.errorMessage.set('');
    this.isLoading.set(true);

    const request =
      this.mode() === 'login'
        ? this.authData.login(credentials)
        : this.authData.register(credentials);

    request.subscribe({
      next: (account) => {
        localStorage.setItem('account', JSON.stringify(account));
        void this.router.navigate(['/home']);
      },
      error: (error: unknown) => {
        this.errorMessage.set(this.getErrorMessage(error));
        this.isLoading.set(false);
      },
      complete: () => {
        this.isLoading.set(false);
      },
    });
  }

  private getErrorMessage(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      const response = error.error as { message?: string | string[] };

      if (Array.isArray(response?.message)) {
        return response.message.join(' ');
      }

      if (response?.message) {
        return response.message;
      }
    }

    return 'Die Anfrage konnte nicht verarbeitet werden';
  }
}
