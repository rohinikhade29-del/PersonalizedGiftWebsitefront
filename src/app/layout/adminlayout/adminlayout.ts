import { Component } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  imports: [RouterLink, RouterOutlet],
  selector: 'app-adminlayout',
  styleUrl: './adminlayout.css',
  templateUrl: './adminlayout.html',
})
export class Adminlayout { 
  constructor(private router: Router){

  }
  logout() {
    localStorage.removeItem("user")
    localStorage.removeItem("token")
    localStorage.removeItem("role")
    this.router.navigate(["/"])
  }
}
