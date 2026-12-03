import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage-payments',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-payment.html',
  styleUrls: ['./manage-payment.css']
})
export class ManagePayment implements OnInit {
  payments: any[] = [];
  filtered: any[] = [];
  searchText: string = '';
  filterStatus: string = 'All';
  selectedPayment: any = null;

  ngOnInit() {
    this.payments = [
      { id: 'PAY101', user: 'Priya Sharma', orderId: 'ORD101', amount: 1299, method: 'UPI', date: '2026-11-14', status: 'Success' },
      { id: 'PAY102', user: 'Rahul Verma', orderId: 'ORD102', amount: 899, method: 'Card', date: '2026-11-15', status: 'Success' },
      { id: 'PAY103', user: 'Ananya Iyer', orderId: 'ORD103', amount: 2499, method: 'COD', date: '2026-11-15', status: 'Pending' },
      { id: 'PAY104', user: 'Aman Khan', orderId: 'ORD104', amount: 599, method: 'UPI', date: '2026-11-16', status: 'Failed' },
      { id: 'PAY105', user: 'Priya Sharma', orderId: 'ORD105', amount: 1599, method: 'Net Banking', date: '2026-11-16', status: 'Refunded' },
    ];
    this.applyFilter();
  }

  get totalRevenue() { return this.payments.filter(p => p.status === 'Success').reduce((sum, p) => sum + p.amount, 0); }
  get successCount() { return this.payments.filter(p => p.status === 'Success').length; }
  get pendingCount() { return this.payments.filter(p => p.status === 'Pending').length; }
  get failedCount() { return this.payments.filter(p => p.status === 'Failed').length; }

  applyFilter() {
    this.filtered = this.payments.filter(p => {
      const search = p.user.toLowerCase().includes(this.searchText.toLowerCase()) || p.orderId.toLowerCase().includes(this.searchText.toLowerCase()) || p.id.toLowerCase().includes(this.searchText.toLowerCase());
      const status = this.filterStatus === 'All' || p.status === this.filterStatus;
      return search && status;
    });
  }

  viewPayment(p: any) { this.selectedPayment = p; }
  closeView() { this.selectedPayment = null; }

  markRefund(p: any) {
    if (confirm(`Refund ₹${p.amount} to ${p.user}?`)) {
      p.status = 'Refunded';
      this.applyFilter();
    }
  }
  getMethodTotal(method: string) {
    return this.payments.filter(p => p.method === method && p.status === 'Success').reduce((s, p) => s + p.amount, 0);
  }

  getMethodCount(method: string) {
    return this.payments.filter(p => p.method === method).length;
  }
}