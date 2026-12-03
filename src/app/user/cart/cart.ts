import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';

interface CartItem {
  id: number; name: string; cat: string; variant: string;
  price: number; img: string; qty: number; giftWrap: boolean;
}

@Component({
  selector: 'app-cart', standalone: true,
  imports: [CommonModule, RouterLink, FormsModule],
  templateUrl: './cart.html', styleUrl: './cart.css'
})
export class Cart {
  promoCode = ''; promoMsg = ''; discountPercent = 0;
  giftMessage = '';
  selectedDate = 'Tomorrow';
  saved: CartItem[] = [];

  dates = [
    { day: 'Today', label: 'Today', price: '₹99' },
    { day: 'Tomorrow', label: 'Tomorrow', price: 'FREE' },
    { day: 'Sat', label: 'Sat, Dec 6', price: 'FREE' },
    { day: 'Sun', label: 'Sun, Dec 7', price: 'FREE' },
  ];

  cart: CartItem[] = [];

  ngOnInit() {
    const saved = JSON.parse(localStorage.getItem('cart') || '[]');
    if (saved.length > 0) {
      this.cart = saved.map((item: any) => ({
        id: item.id,
        name: item.name,
        cat: item.cat || item.category || 'Gift',
        variant: item.variant || item.tag || 'Standard',
        price: item.price,
        img: item.img || item.image || '',
        qty: item.qty || 1,
        giftWrap: item.giftWrap || false
      }));
    } else {
      this.cart = [
        { id: 1, name: 'Eternal Rose Bouquet', cat: 'Bouquets', variant: 'Red • Medium', price: 999, img: 'https://images.unsplash.com/photo-1494972308805-463bc619d34e?w=800&q=80', qty: 1, giftWrap: false },
        { id: 2, name: 'Luxury Chocolate Box', cat: 'Chocolates', variant: '24 Pcs • Dark', price: 699, img: 'https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=800&q=80', qty: 1, giftWrap: false },
        { id: 3, name: 'Plush Teddy - Ivory', cat: 'Teddies', variant: '3ft • Ivory', price: 799, img: 'https://images.unsplash.com/photo-1559454403-b8fb88521f11?w=800&q=80', qty: 1, giftWrap: false },
      ];
    }
  }
  saveCart() {
    localStorage.setItem('cart', JSON.stringify(this.cart));
  }
  get subtotal() { return this.cart.reduce((s, c) => s + c.price * c.qty, 0); }
  get discount() { return Math.round(this.subtotal * this.discountPercent / 100); }
  get delivery() { return this.subtotal >= 999 || this.subtotal === 0 ? 0 : 49; }
  get grandTotal() { return this.subtotal - this.discount + this.delivery; }
  getProgress() { return Math.min((this.subtotal / 999) * 100, 100); }

  increase(c: CartItem) { c.qty++; this.saveCart(); }
  decrease(c: CartItem) { if (c.qty > 1) c.qty--; this.saveCart(); }
  removeItem(id: number) { this.cart = this.cart.filter(c => c.id !== id);; this.saveCart(); }
  saveForLater(c: CartItem) { this.saved.push(c); this.removeItem(c.id); this.saveCart(); }
  moveBack(c: CartItem) { this.cart.push(c); this.saved = this.saved.filter(s => s.id !== c.id); this.saveCart(); }

  applyPromo() {
    if (this.promoCode.toUpperCase() === 'GIFTLY10') { this.discountPercent = 10; this.promoMsg = '✅ 10% OFF applied'; }
    else { this.discountPercent = 0; this.promoMsg = '❌ Try GIFTLY10'; }
  }
  checkout() { alert(`Order placed! ₹${this.grandTotal} • Delivery: ${this.selectedDate} ❤️`); this.cart = []; this.saveCart(); }
}