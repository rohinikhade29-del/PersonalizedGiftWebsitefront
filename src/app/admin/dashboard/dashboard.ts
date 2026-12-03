
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class AdminDashboard implements OnInit {

  totalOrders = 0;
  totalCustomers = 0;
  totalFeedback = 0;
  totalProducts = 0;

  recentOrders: any[] = [];

  ngOnInit(): void {
    this.loadDashboardData();
  }

  loadDashboardData(): void {
    const orders = JSON.parse(localStorage.getItem('orders') || '[]');
    const feedback = JSON.parse(localStorage.getItem('feedbackList') || '[]');
    const customers = JSON.parse(localStorage.getItem('customers') || '[]');
    const products = JSON.parse(localStorage.getItem('products') || '[]');

    this.totalOrders = orders.length;
    this.totalFeedback = feedback.length;
    this.totalCustomers = customers.length;
    this.totalProducts = products.length;

    this.recentOrders = orders.slice().reverse().slice(0, 5);
  }

  getGiftName(order: any): string {
    return order.gift?.name || order.gift?.title || 'Gift Box';
  }

  getCustomerName(order: any): string {
    return order.customer?.name || 'Customer';
  }

  getStatus(order: any): string {
    return order.status || 'Order Placed';
  }
}
