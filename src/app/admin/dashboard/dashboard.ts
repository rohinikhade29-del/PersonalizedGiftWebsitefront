import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css']
})
export class AdminDashboard {
  toast = '';
  week = [
    { d: 'Sun', v: 35 }, { d: 'Mon', v: 48 }, { d: 'Tue', v: 62 },
    { d: 'Wed', v: 58 }, { d: 'Thu', v: 78 }, { d: 'Fri', v: 90 }, { d: 'Sat', v: 100 },
  ];
  orders = [
    { id: 'WW-004', customer: 'Ananya Patil', gift: 'Blush Bloom Hamper', price: 1499, status: 'Shipped', ini: 'AP' },
    { id: 'WW-003', customer: 'Riya Deshmukh', gift: 'Golden Celebration Box', price: 1899, status: 'Processing', ini: 'RD' },
    { id: 'WW-002', customer: 'Meera Pawar', gift: 'Little Joy Gift Box', price: 999, status: 'Shipped', ini: 'MP' },
    { id: 'WW-001', customer: 'Sneha Kulkarni', gift: 'Blush Bloom Hamper', price: 1499, status: 'Delivered', ini: 'SK' },
  ];
  collections = [
    { name: 'Blush Bloom Hamper', price: 1499, img: 'blush.jpg', tag: 'BESTSELLER' },
    { name: 'Golden Celebration Box', price: 1899, img: 'celebration.jpg', tag: 'PREMIUM' },
    { name: 'Little Joy Gift Box', price: 999, img: 'little.jpg', tag: 'NEW' },
  ];
  onImageError(e: any) { e.target.src = 'littlebox.jpg'; }
  showToast(m: string) { this.toast = m; setTimeout(() => this.toast = '', 2800); }
}