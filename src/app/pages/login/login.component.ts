import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email = '';
  password = '';
  errorMessage = '';

  constructor(private authService: AuthService, private router: Router) {}

  login() {
    if (this.email === 'Admin' && this.password === '12345') {
      localStorage.setItem('isLoggedIn', 'true');
      this.authService.refreshAuthStatus();
      this.router.navigate(['/profile']);
    } else {
      this.errorMessage = "Ім'я користувача або пароль введені не вірно";
    }
  }
}
