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
  searchText = '';
  statusFilter = 'All';
  methodFilter = 'All';
  selected: any = null;
  toast = '';

  chart = [
    { day: 'Mon', val: 4200 }, { day: 'Tue', val: 6800 }, { day: 'Wed', val: 3100 },
    { day: 'Thu', val: 8900 }, { day: 'Fri', val: 5400 }, { day: 'Sat', val: 12400 }, { day: 'Sun', val: 9800 },
  ];

  ngOnInit() {
    this.payments = [
      { id: 'ORD-1001', customer: 'Priya Sharma', email: 'priya@gmail.com', gift: 'Custom Photo Mug 🎁', amount: 899, method: 'UPI', status: 'Paid', date: '05 Dec 2026', time: '11:20 AM', txn: 'UPI-98451234' },
      { id: 'ORD-1002', customer: 'Aman Khan', email: 'aman@gmail.com', gift: 'Personalized Cushion 🧸', amount: 1499, method: 'Card', status: 'Paid', date: '05 Dec 2026', time: '10:05 AM', txn: 'CARD-77881234' },
      { id: 'ORD-1003', customer: 'Rahul Verma', email: 'rahul@gmail.com', gift: 'Name Necklace 💌', amount: 1999, method: 'COD', status: 'Pending', date: '04 Dec 2026', time: '06:40 PM', txn: 'COD-55210098' },
      { id: 'ORD-1004', customer: 'Sneha Patil', email: 'sneha@gmail.com', gift: 'Gift Hamper 🎀', amount: 2499, method: 'Wallet', status: 'Paid', date: '04 Dec 2026', time: '02:15 PM', txn: 'WAL-33129087' },
      { id: 'ORD-1005', customer: 'Ananya Iyer', email: 'ananya@gmail.com', gift: 'Photo Frame 🖼️', amount: 1299, method: 'UPI', status: 'Refunded', date: '03 Dec 2026', time: '09:30 AM', txn: 'UPI-11098765' },
      { id: 'ORD-1006', customer: 'Vikram Singh', email: 'vikram@gmail.com', gift: 'Custom T-Shirt 👕', amount: 999, method: 'Card', status: 'Failed', date: '03 Dec 2026', time: '08:10 PM', txn: 'CARD-00981234' },
    ];
    this.apply();
  }

  get totalRevenue() { return this.payments.filter(p => p.status === 'Paid').reduce((s, p) => s + p.amount, 0); }
  get todayRevenue() { return this.payments.filter(p => p.date === '05 Dec 2026' && p.status === 'Paid').reduce((s, p) => s + p.amount, 0); }
  get pendingCount() { return this.payments.filter(p => p.status === 'Pending').length; }
  get refunded() { return this.payments.filter(p => p.status === 'Refunded').reduce((s, p) => s + p.amount, 0); }
  get maxChart() { return Math.max(...this.chart.map(c => c.val)); }

  setStatus(s: string) { this.statusFilter = s; this.apply(); }
  setMethod(m: string) { this.methodFilter = m; this.apply(); }

  apply() {
    this.filtered = this.payments.filter(p => {
      const s = (p.customer + p.id + p.gift + p.email).toLowerCase().includes(this.searchText.toLowerCase());
      const st = this.statusFilter === 'All' || p.status === this.statusFilter;
      const me = this.methodFilter === 'All' || p.method === this.methodFilter;
      return s && st && me;
    });
  }

  markPaid(p: any) { p.status = 'Paid'; this.apply(); this.showToast('Marked as Paid ✅'); }
  refund(p: any) { if (confirm('Refund ₹' + p.amount + ' to ' + p.customer + '?')) { p.status = 'Refunded'; this.apply(); this.showToast('Refund done 💸'); } }
  initials(n: string) { return n.split(' ').map(x => x[0]).join('').toUpperCase(); }
  methodIcon(m: string) { return m === 'UPI' ? '📱' : m === 'Card' ? '💳' : m === 'COD' ? '💵' : '👛'; }

  exportCSV() {
    const header = 'Order,Customer,Gift,Amount,Method,Status,Date\n';
    const rows = this.filtered.map(p => `${p.id},${p.customer},${p.gift},${p.amount},${p.method},${p.status},${p.date}`).join('\n');
    const blob = new Blob([header + rows], { type: 'text/csv' });
    const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = 'payments.csv'; a.click();
    this.showToast('Payments CSV Downloaded 📥');
  }
  showToast(m: string) { this.toast = m; setTimeout(() => this.toast = '', 2500); }
}