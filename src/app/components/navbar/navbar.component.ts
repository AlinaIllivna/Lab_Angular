import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from 'src/app/services/auth.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrls: ['./navbar.component.css']
})
export class NavbarComponent implements OnInit {
  isLoggedIn = false;

  constructor(public authService: AuthService, private router: Router) {}

  ngOnInit(): void {
  this.authService.refreshAuthStatus(); // <== Додаємо цю стрічку
  this.authService.getAuthStatus().subscribe(status => {
    this.isLoggedIn = status;
  });
}



  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
