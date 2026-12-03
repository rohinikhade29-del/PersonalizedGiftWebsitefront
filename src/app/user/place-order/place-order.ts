import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-place-order',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './place-order.html',
  styleUrl: './place-order.css'
})
export class PlaceOrder {
  constructor(private router: Router) { }

  // FORM DATA
  name = '';
  phone = '';
  address = '';
  city = 'Satara';
  pincode = '';
  note = '';

  payment = 'cod'; // cod | upi | card
  upiId = '';
  cardNumber = '';
  cardName = '';
  cardExpiry = '';
  cardCvv = '';

  placed = false;
  orderId = '';

  // CART - Demo Items
  items = [
    { name: 'Personalized Photo Mug', emoji: '☕', price: 499, qty: 1, img: 'Mug • White • Photo Print' },
    { name: 'Surprise Gift Box', emoji: '🎁', price: 1299, qty: 1, img: 'Box • Red • With Card' },
  ];

  coupon = '';
  couponApplied = false;
  couponMsg = '';

  get subtotal() {
    return this.items.reduce((s, i) => s + i.price * i.qty, 0);
  }
  get discount() {
    return this.couponApplied ? 200 : 0;
  }
  get deliveryCharge() {
    return this.subtotal > 999 ? 0 : 49;
  }
  get total() {
    return this.subtotal - this.discount + this.deliveryCharge;
  }

  applyCoupon() {
    if (this.coupon.trim().toUpperCase() === 'LOVE200') {
      this.couponApplied = true;
      this.couponMsg = '✓ Coupon Applied! ₹200 OFF';
    } else {
      this.couponApplied = false;
      this.couponMsg = '✗ Invalid Coupon. Try LOVE200';
    }
  }

  increase(item: any) { item.qty++; }
  decrease(item: any) { if (item.qty > 1) item.qty--; }
  remove(item: any) { this.items = this.items.filter(i => i !== item); }

  placeOrder() {
    if (!this.name || !this.phone || !this.address || !this.pincode) {
      alert('Please fill Name, Phone, Address and Pincode!');
      return;
    }
    if (this.phone.length < 10) {
      alert('Please enter valid 10-digit Phone Number!');
      return;
    }
    // Order ID Generate
    this.orderId = 'WW' + Math.floor(1000 + Math.random() * 9000);
    this.placed = true;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  goTrack() {
    this.router.navigate(['/user/track-order']);
  }
}