
// логіку захисту маршруту
// Дозволяє або блокує доступ до сторінок (наприклад, профілю), якщо користувач не увійшов
import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
// Використовує сервіс AuthService, щоб перевірити, чи користувач автентифікований.
export class AuthGuard implements CanActivate {
  constructor(private authService: AuthService, private router: Router) {}

  canActivate(): boolean {
    if (this.authService.isAuthenticated()) {
      return true;//Якщо так — дозволяє доступ
    } else {
      this.router.navigate(['/login']);
      return false;//Якщо ні — перенаправляє на /login і блокує доступ
    }
  }
}
