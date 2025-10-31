// Авторизація користувача: вхід/вихід, статус, localStorage
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private loggedIn = new BehaviorSubject<boolean>(this.hasToken());

  constructor() {}

  private hasToken(): boolean {
    return localStorage.getItem('isLoggedIn') === 'true';
  }

  register(email: string, password: string): boolean {
    if (!email || !password) return false;

    localStorage.setItem('user', JSON.stringify({ email, password }));
    return true;
  }

  login(email: string, password: string): boolean {
    const user = JSON.parse(localStorage.getItem('user') || '{}');

    if (user.email === email && user.password === password) {
      localStorage.setItem('isLoggedIn', 'true');
      this.loggedIn.next(true);
      return true;
    }

    return false;
  }

  logout(): void {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('user');
   
    this.loggedIn.next(false);
  }

  isAuthenticated(): boolean {
    return this.loggedIn.value;
  }

  getAuthStatus() {
    return this.loggedIn.asObservable();
  }

  refreshAuthStatus(): void {
    const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
    this.loggedIn.next(isLoggedIn);
  }

  // ✅ ДОДАНИЙ метод для отримання імені користувача
  getCurrentUser(): string {
    const user = JSON.parse(localStorage.getItem('user') || '{}');
    return user.email || 'default';
  }
}
