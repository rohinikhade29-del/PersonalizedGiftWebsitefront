
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-admin-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-login.html',
  styleUrl: './admin-login.css'
})
export class AdminLogin {

  email = '';
  password = '';
  showPassword = false;
  errorMessage = '';

  constructor(private router: Router) { }

  login() {
    if (
      this.email === 'admin@wrapwish.com' &&
      this.password === 'admin123'
    ) {
      this.errorMessage = '';
      this.router.navigate(['/admin/dashboard']);
    } else {
      this.errorMessage = 'Invalid email or password!';
    }
  }
}
