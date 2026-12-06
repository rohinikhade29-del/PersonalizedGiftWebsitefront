import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './admin-login.html',
  styleUrls: ['./admin-login.css']
})
export class AdminLogin {
  email = '';
  password = '';
  showPass = false;
  error = '';
  loading = false;
  toast = '';

  constructor(private router: Router) { }
  showToast(m: string) {
    this.toast = m;
    setTimeout(() => this.toast = '', 2800);
  }

  login() {
    this.error = '';
    if (!this.email || !this.password) { this.error = 'Please enter email & password'; return; }

    this.loading = true;

    // DEMO ADMIN - change later to your backend
    setTimeout(() => {
      this.loading = false;
      if (this.email === 'admin@giftjoy.in' && this.password === 'admin123') {
        localStorage.setItem('user', JSON.stringify({ name: 'Admin', email: this.email }));
        localStorage.setItem('token', 'admin-token-123');
        localStorage.setItem('role', 'admin');
        this.toast = 'Welcome back, Admin! 🎉';
        setTimeout(() => this.router.navigate(['/admin/dashboard']), 800);
      } else {
        this.error = 'Wrong email or password. Try admin@giftjoy.in / admin123';
      }
    }, 800);
  }

  fillDemo() {
    this.email = 'admin@giftjoy.in';
    this.password = 'admin123';
    this.error = '';
  }
}