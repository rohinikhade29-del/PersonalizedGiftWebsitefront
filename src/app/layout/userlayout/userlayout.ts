import { Component } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterLink, RouterOutlet],
  selector: 'app-userlayout',
  styleUrl: './userlayout.css',
  templateUrl: './userlayout.html',
})
export class Userlayout {
  constructor(private router: Router){

  }
  logout() {
    localStorage.removeItem("user")
    localStorage.removeItem("token")
    localStorage.removeItem("role")
    this.router.navigate(["/"])
  }
}
