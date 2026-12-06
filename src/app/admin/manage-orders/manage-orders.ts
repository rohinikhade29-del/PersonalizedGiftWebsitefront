
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

type OrderStatus =
  | 'Placed'
  | 'Processing'
  | 'Shipped'
  | 'Delivered'
  | 'Cancelled';

interface Order {
  id: string;
  customer: string;
  initials: string;
  email: string;
  product: string;
  description: string;
  amount: number;
  image: string;
  date: string;
  payment: string;
  delivery: string;
  address: string;
  status: OrderStatus;
}

@Component({
  selector: 'app-manage-orders',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './manage-orders.html',
  styleUrls: ['./manage-orders.css']
})
export class ManageOrders {

  searchTerm = '';
  statusFilter = 'All';
  selectedOrder: Order | null = null;
  message = '';

  orders: Order[] = [
    {
      id: 'WW-2026-001',
      customer: 'Ananya Patil',
      initials: 'AP',
      email: 'ananya@example.com',
      product: 'Blush Bloom Hamper',
      description: 'A beautiful collection of thoughtful surprises.',
      amount: 1499,
      image: 'blush1.jpg',
      date: '05 Dec 2026',
      payment: 'UPI · Paid',
      delivery: '10 Dec 2026',
      address: 'Sangli, Maharashtra',
      status: 'Placed'
    },
    {
      id: 'WW-2026-002',
      customer: 'Riya Deshmukh',
      initials: 'RD',
      email: 'riya@example.com',
      product: 'Golden Celebration Box',
      description: 'A golden-themed gift for memorable occasions.',
      amount: 1899,
      image: 'golden1.jpg',
      date: '04 Dec 2026',
      payment: 'Card · Paid',
      delivery: '09 Dec 2026',
      address: 'Kolhapur, Maharashtra',
      status: 'Processing'
    },
    {
      id: 'WW-2026-003',
      customer: 'Meera Pawar',
      initials: 'MP',
      email: 'meera@example.com',
      product: 'Little Joy Gift Box',
      description: 'A sweet little box filled with happiness.',
      amount: 999,
      image: 'littlejoy.jpg',
      date: '03 Dec 2026',
      payment: 'UPI · Paid',
      delivery: '08 Dec 2026',
      address: 'Pune, Maharashtra',
      status: 'Shipped'
    },
    {
      id: 'WW-2026-004',
      customer: 'Ishita Kulkarni',
      initials: 'IK',
      email: 'ishita@example.com',
      product: 'Personalised Memory Box',
      description: 'A keepsake made special with personal memories.',
      amount: 1299,
      image: 'memory.jpg',
      date: '01 Dec 2026',
      payment: 'Card · Paid',
      delivery: '04 Dec 2026',
      address: 'Mumbai, Maharashtra',
      status: 'Delivered'
    },
    {
      id: 'WW-2026-005',
      customer: 'Aarav Sharma',
      initials: 'AS',
      email: 'aarav@example.com',
      product: 'Love Letter Box',
      description: 'A thoughtful keepsake for a special person.',
      amount: 899,
      image: 'letters.jpg',
      date: '30 Nov 2026',
      payment: 'COD',
      delivery: 'Cancelled',
      address: 'Nashik, Maharashtra',
      status: 'Cancelled'
    },
    {
      id: 'WW-2026-006',
      customer: 'Kabir Shah',
      initials: 'KS',
      email: 'kabir@example.com',
      product: 'Custom Photo Gift Set',
      description: 'A personalised collection of photo memories.',
      amount: 1599,
      image: 'photoset.jpg',
      date: '29 Nov 2026',
      payment: 'UPI · Paid',
      delivery: '07 Dec 2026',
      address: 'Satara, Maharashtra',
      status: 'Processing'
    }
  ];

  get placedCount(): number {
    return this.orders.filter(o => o.status === 'Placed').length;
  }

  get processingCount(): number {
    return this.orders.filter(o => o.status === 'Processing').length;
  }

  get shippedCount(): number {
    return this.orders.filter(o => o.status === 'Shipped').length;
  }

  get deliveredCount(): number {
    return this.orders.filter(o => o.status === 'Delivered').length;
  }

  get filteredOrders(): Order[] {
    const search = this.searchTerm.toLowerCase().trim();

    return this.orders.filter(order => {
      const matchesSearch =
        order.id.toLowerCase().includes(search) ||
        order.customer.toLowerCase().includes(search) ||
        order.product.toLowerCase().includes(search) ||
        order.email.toLowerCase().includes(search);

      const matchesStatus =
        this.statusFilter === 'All' ||
        order.status === this.statusFilter;

      return matchesSearch && matchesStatus;
    });
  }

  onSearch(event: Event): void {
    this.searchTerm =
      (event.target as HTMLInputElement).value;
  }

  onFilter(event: Event): void {
    this.statusFilter =
      (event.target as HTMLSelectElement).value;
  }

  resetFilters(): void {
    this.searchTerm = '';
    this.statusFilter = 'All';
  }

  viewOrder(order: Order): void {
    this.selectedOrder = order;
  }

  closeOrder(): void {
    this.selectedOrder = null;
  }

  nextActionLabel(order: Order): string {
    switch (order.status) {
      case 'Placed':
        return 'START PREPARING';
      case 'Processing':
        return 'MARK AS SHIPPED';
      case 'Shipped':
        return 'MARK AS DELIVERED';
      default:
        return 'UPDATE ORDER';
    }
  }

  advanceOrder(order: Order): void {
    const steps: OrderStatus[] = [
      'Placed',
      'Processing',
      'Shipped',
      'Delivered'
    ];

    const currentIndex = steps.indexOf(order.status);

    if (currentIndex === -1 || currentIndex === steps.length - 1) {
      return;
    }

    order.status = steps[currentIndex + 1];

    this.showMessage(
      order.id + ' updated to ' + order.status + '.'
    );
  }

  private showMessage(text: string): void {
    this.message = text;

    setTimeout(() => {
      this.message = '';
    }, 3000);
  }
}
