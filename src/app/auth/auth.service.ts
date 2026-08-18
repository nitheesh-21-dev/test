import { Injectable, signal } from '@angular/core';

const STORAGE_KEY = 'login-app.session';

export interface SessionUser {
  email: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly currentUser = signal<SessionUser | null>(this.readStoredUser());

  readonly user = this.currentUser.asReadonly();

  isAuthenticated(): boolean {
    return this.currentUser() !== null;
  }

  login(email: string, password: string): boolean {
    const normalizedEmail = email.trim().toLowerCase();

    if (normalizedEmail !== 'admin@example.com' || password !== 'password123') {
      return false;
    }

    const session: SessionUser = { email: normalizedEmail };
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(session));
    this.currentUser.set(session);
    return true;
  }

  logout(): void {
    sessionStorage.removeItem(STORAGE_KEY);
    this.currentUser.set(null);
  }

  private readStoredUser(): SessionUser | null {
    try {
      const raw = sessionStorage.getItem(STORAGE_KEY);
      if (!raw) {
        return null;
      }

      const parsed = JSON.parse(raw) as SessionUser;
      if (!parsed?.email) {
        return null;
      }

      return parsed;
    } catch {
      return null;
    }
  }
}
