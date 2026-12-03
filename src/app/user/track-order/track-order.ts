import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-track-order',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './track-order.html',
  styleUrl: './track-order.css'
})
export class TrackOrder {
  orderId = '';
  searched = false;
  notFound = false;

  order: any = null;

  // Demo Orders - Backend nasla tari chaltil
  demoOrders: any = {
    'WW1001': {
      id: 'WW1001',
      product: 'Personalized Photo Mug',
      image: '☕',
      price: 499,
      date: '28 Nov 2026',
      delivery: '02 Dec 2026',
      status: 2, // 0:Placed, 1:Packed, 2:Shipped, 3:Out, 4:Delivered
      address: 'Satara, Maharashtra'
    },
    'WW1002': {
      id: 'WW1002',
      product: 'Custom Name Necklace',
      image: '💝',
      price: 899,
      date: '30 Nov 2026',
      delivery: '04 Dec 2026',
      status: 1,
      address: 'Pune, Maharashtra'
    },
    'WW1003': {
      id: 'WW1003',
      product: 'Surprise Gift Box',
      image: '🎁',
      price: 1299,
      date: '01 Dec 2026',
      delivery: '05 Dec 2026',
      status: 4,
      address: 'Mumbai, Maharashtra'
    }
  };

  steps = [
    { label: 'Order Placed', icon: '🧾', desc: 'We received your order' },
    { label: 'Packed', icon: '📦', desc: 'Gift is packed with love' },
    { label: 'Shipped', icon: '🚚', desc: 'On the way to you' },
    { label: 'Out for Delivery', icon: '🛵', desc: 'Almost there!' },
    { label: 'Delivered', icon: '🎉', desc: 'Enjoy your WrapWish!' }
  ];

  trackOrder() {
    this.searched = true;
    const id = this.orderId.trim().toUpperCase();
    if (this.demoOrders[id]) {
      this.order = this.demoOrders[id];
      this.notFound = false;
    } else {
      this.order = null;
      this.notFound = true;
    }
  }

  getProgress() {
    if (!this.order) return 0;
    return (this.order.status / 4) * 100;
  }
}