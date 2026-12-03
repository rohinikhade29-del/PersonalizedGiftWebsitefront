import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage-orders',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-orders.html',
  styleUrl: './manage-orders.css'
})
export class ManageOrders implements OnInit {

  orders: any[] = [];
  searchText = '';
  selectedStatus = 'All';
  selectedOrder: any = null;

  statuses = [
    'Order Placed',
    'Processing',
    'Shipped',
    'Out for Delivery',
    'Delivered',
    'Cancelled'
  ];

  ngOnInit(): void {
    this.loadOrders();
  }

  loadOrders(): void {
    const savedOrders = localStorage.getItem('orders');
    this.orders = savedOrders ? JSON.parse(savedOrders) : [];

    this.orders = this.orders.map(order => ({
      ...order,
      status: order.status || order.orderStatus || 'Order Placed'
    }));

    this.saveOrders();
  }

  saveOrders(): void {
    localStorage.setItem('orders', JSON.stringify(this.orders));
  }

  get filteredOrders(): any[] {
    return this.orders.filter(order => {
      const search = this.searchText.toLowerCase();

      const matchesSearch =
        this.getOrderId(order).toLowerCase().includes(search) ||
        this.getCustomerName(order).toLowerCase().includes(search) ||
        this.getGiftName(order).toLowerCase().includes(search);

      const matchesStatus =
        this.selectedStatus === 'All' ||
        order.status === this.selectedStatus;

      return matchesSearch && matchesStatus;
    });
  }

  getOrderId(order: any): string {
    return String(order.orderId || order.id || 'N/A');
  }

  getCustomerName(order: any): string {
    return order.customerName ||
      order.name ||
      order.customer?.name ||
      order.customerDetails?.name ||
      'Customer';
  }

  getGiftName(order: any): string {
    return order.giftName ||
      order.name ||
      order.gift?.name ||
      order.productName ||
      'Personalized Gift';
  }

  getAmount(order: any): number {
    return Number(
      order.totalAmount ||
      order.total ||
      order.amount ||
      order.gift?.totalAmount ||
      order.gift?.price ||
      0
    );
  }

  getOrderDate(order: any): string {
    return order.orderDate || order.date || order.createdAt || '';
  }

  getInitials(name: string): string {
    return name.split(' ')
      .map(part => part.charAt(0))
      .slice(0, 2)
      .join('')
      .toUpperCase();
  }

  updateStatus(order: any, newStatus: string): void {
    order.status = newStatus;
    this.saveOrders();
  }

  viewOrder(order: any): void {
    this.selectedOrder = order;
  }

  closeDetails(): void {
    this.selectedOrder = null;
  }

  deleteOrder(order: any): void {
    if (confirm('Are you sure you want to delete this order?')) {
      this.orders = this.orders.filter(item => item !== order);
      this.saveOrders();
    }
  }

  get pendingCount(): number {
    return this.orders.filter(order =>
      !['Delivered', 'Cancelled'].includes(order.status)
    ).length;
  }

  get deliveredCount(): number {
    return this.orders.filter(order =>
      order.status === 'Delivered'
    ).length;
  }

  get totalRevenue(): number {
    return this.orders
      .filter(order => order.status !== 'Cancelled')
      .reduce((sum, order) => sum + this.getAmount(order), 0);
  }
}