import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { User } from '../../models/user';
import { UserService } from '../../services/user.service';

import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class LoginComponent {
  user: User = new User()
  constructor(private us: UserService, private router: Router) {

  }
  submitdata() {
    this.us.login(this.user).subscribe(data => {
      localStorage.setItem("user", JSON.stringify(data.user))
      localStorage.setItem("role", data.user.role)
      localStorage.setItem("token", data.token)
      if (data.user.role === "user") {
        this.router.navigate(["/user/"])
      }
      else {
        this.router.navigate(["/admin/"])
      }
    }, err => {
      alert("Invalid email id or password")
    })
  }
  onLogin() {
    this.submitdata();
  }
}
