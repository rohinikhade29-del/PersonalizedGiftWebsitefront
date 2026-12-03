import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { HttpClient, HttpHeaders } from '@angular/common/http';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class DashboardComponent implements OnInit {

  // --- USER (Real + Fallback) ---
  user: any = { name: 'Priya Sharma', email: 'priya@gmail.com' };

  // --- ORDERS - Dummy shown if Backend fails ---
  recentOrders: any[] = [
    { id: '#WW1024', name: 'Personalized Mug', img: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=200', status: 'Delivered', date: '28 Nov 2026', price: '₹499', progress: 100 },
    { id: '#WW1025', name: 'Photo Memory Box', img: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=200', status: 'Shipped', date: '30 Nov 2026', price: '₹999', progress: 68 },
    { id: '#WW1026', name: 'Love Necklace', img: 'https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=200', status: 'Processing', date: '1 Dec 2026', price: '₹799', progress: 30 },
  ];

  // --- RECOMMENDED - Dummy shown if Backend fails ---
  suggestions: any[] = [
    { name: 'Birthday Surprise Box', price: '₹1,299', old: '₹1,799', img: 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=400', tag: 'Bestseller' },
    { name: 'Couple Photo Frame', price: '₹899', old: '₹1,199', img: 'https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=400', tag: 'New' },
    { name: 'Customized Cushion', price: '₹699', old: '₹999', img: 'https://images.unsplash.com/photo-1584100936595-c0654b55a2e2?w=400', tag: '20% Off' },
  ];

  stats = { totalOrders: 12, wishlist: 8, giftsSent: 5, points: 250 };

  constructor(private http: HttpClient) { }

  ngOnInit() {
    const token = localStorage.getItem('token') || localStorage.getItem('authToken') || '';
    const headers = new HttpHeaders({ Authorization: `Bearer ${token}` });

    // 1. TRY REAL USER - if fails, keep dummy Priya
    if (token) {
      this.http.get<any>('http://localhost:5000/api/auth/me', { headers }).subscribe({
        next: (res) => {
          if (res?.user) this.user = res.user;
          else if (res?.name) this.user = res;
        },
        error: () => {
          const saved = localStorage.getItem('user');
          if (saved) {
            try { this.user = JSON.parse(saved); } catch { }
          }
        }
      });

      // 2. TRY REAL ORDERS - only replace if data exists
      this.http.get<any[]>('http://localhost:5000/api/orders/my-orders', { headers }).subscribe({
        next: (orders) => {
          if (orders && orders.length > 0) {
            this.recentOrders = orders.slice(0, 3).map((o: any) => ({
              id: '#' + (o._id ? o._id.slice(-6).toUpperCase() : 'WW0000'),
              name: o.items?.[0]?.name || o.items?.[0]?.product?.name || 'Gift Order',
              img: o.items?.[0]?.image || o.items?.[0]?.product?.image || 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=200',
              status: o.status || 'Processing',
              date: o.createdAt ? new Date(o.createdAt).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' }) : '',
              price: '₹' + (o.totalAmount || o.total || 0),
              progress: o.status === 'Delivered' ? 100 : o.status === 'Shipped' ? 68 : 30
            }));
            this.stats.totalOrders = orders.length;
            this.stats.points = orders.length * 20;
          }
        },
        error: (err) => console.log('Backend off - showing dummy orders')
      });
    }

    // 3. TRY REAL PRODUCTS - only replace if data exists
    this.http.get<any[]>('http://localhost:5000/api/products').subscribe({
      next: (products) => {
        if (products && products.length > 0) {
          this.suggestions = products.slice(0, 3).map((p: any) => ({
            name: p.name,
            price: '₹' + p.price,
            old: '₹' + (p.originalPrice || p.price + 300),
            img: p.image || p.img || 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=400',
            tag: p.tag || 'Bestseller'
          }));
        }
      },
      error: () => console.log('Backend off - showing dummy products')
    });
  }

  get firstName() {
    return this.user?.name?.split(' ')[0] || 'Friend';
  }
}

// Alias so both imports work - fixes "has no exported member Dashboard" error
export { DashboardComponent as Dashboard };