import { Component } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Footer } from '../../guest/footer/footer';

@Component({
  imports: [RouterLink, RouterOutlet, Footer],
  selector: 'app-guestlayout',
  styleUrl: './guestlayout.css',
  templateUrl: './guestlayout.html',
})
export class Guestlayout { }
