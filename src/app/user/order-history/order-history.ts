import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-order-history',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './order-history.html',
  styleUrl: './order-history.css'
})
export class OrderHistory {
  constructor(private router: Router) { }

  filter = 'all';

  // TIMELINE DATA - Date Wise Group
  months = [
    {
      month: 'December 2026',
      totalSpent: 2198,
      orders: [
        { id: 'WW1003', day: '01', product: 'Surprise Gift Box', emoji: '🎁', for: 'For Aai', price: 1299, status: 'Delivered', statusClass: 'delivered', time: 'Delivered on 03 Dec • 2:30 PM', payment: 'UPI' },
        { id: 'WW1002', day: '28', product: 'Custom Name Necklace', emoji: '💝', for: 'For Priya', price: 899, status: 'On The Way', statusClass: 'shipped', time: 'Arriving Tomorrow', payment: 'COD' }
      ]
    },
    {
      month: 'November 2026',
      totalSpent: 1647,
      orders: [
        { id: 'WW1001', day: '20', product: 'Personalized Photo Mug', emoji: '☕', for: 'For Baba', price: 499, status: 'Delivered', statusClass: 'delivered', time: 'Delivered on 22 Nov', payment: 'Card' },
        { id: 'WW1000', day: '15', product: 'Chocolate Bouquet', emoji: '🍫', for: 'For Best Friend', price: 649, status: 'Cancelled', statusClass: 'cancelled', time: 'Cancelled on 16 Nov', payment: 'UPI' },
        { id: 'WW0999', day: '05', product: 'Photo Frame', emoji: '🖼️', for: 'For Family', price: 499, status: 'Delivered', statusClass: 'delivered', time: 'Delivered on 07 Nov', payment: 'COD' }
      ]
    }
  ];

  get filteredMonths() {
    if (this.filter === 'all') return this.months;
    return this.months.map(m => ({
      ...m,
      orders: m.orders.filter(o => {
        if (this.filter === 'delivered') return o.status === 'Delivered';
        if (this.filter === 'active') return o.status === 'On The Way';
        if (this.filter === 'cancelled') return o.status === 'Cancelled';
        return true;
      })
    })).filter(m => m.orders.length > 0);
  }

  get totalOrders() {
    return this.months.reduce((s, m) => s + m.orders.length, 0);
  }

  track() { this.router.navigate(['/user/track-order']); }
  reorder() { this.router.navigate(['/user/place-order']); }
}