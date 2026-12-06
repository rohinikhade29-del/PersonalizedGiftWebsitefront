import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage-categories',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-categories.html',
  styleUrls: ['./manage-categories.css']
})
export class ManageCategories implements OnInit {
  categories: any[] = [];
  filtered: any[] = [];
  searchText = '';
  showForm = false;
  toast = '';
  newCat: any = { name: '', image: '', desc: '', color: '#5A0F1B' };
  editing: any = null;

  ngOnInit() {
    this.categories = [
      { name: 'Birthday Gifts', image: 'bdaygift.jpg', desc: 'Cakes, balloons, surprise boxes for birthdays', gifts: 48, orders: 342, color: '#FF8A9A', bg: '#FFF0F2', status: 'Active' },
      { name: 'Anniversary', image: 'wedanni.jpg', desc: 'Romantic gifts for couples & partners', gifts: 32, orders: 268, color: '#B01A2E', bg: '#FDF0F0', status: 'Active' },
      { name: 'Wedding', image: 'wedcouple.jpg', desc: 'Premium wedding & couple gifts', gifts: 24, orders: 154, color: '#E8C97A', bg: '#FFF9E6', status: 'Active' },
      { name: 'For Him', image: 'forhim.jpg', desc: 'Wallets, watches, grooming for men', gifts: 38, orders: 298, color: '#3B0A12', bg: '#F5EFEF', status: 'Active' },
      { name: 'For Her', image: 'forher.jpg', desc: 'Jewellery, flowers, cute gifts for her', gifts: 52, orders: 412, color: '#FF6B9D', bg: '#FFF0F5', status: 'Active' },
      { name: 'Kids & Toys', image: 'kidtoy.jpg', desc: 'Toys, games & fun for little ones', gifts: 29, orders: 186, color: '#4CAF50', bg: '#F0F9F0', status: 'Active' },
      { name: 'Festival', image: 'festival.jpg', desc: 'Diwali, Rakhi, Christmas special', gifts: 41, orders: 376, color: '#FF9800', bg: '#FFF4E6', status: 'Active' },
      { name: 'Personalized', image: 'personall.jpg', desc: 'Photo mugs, frames, name gifts', gifts: 64, orders: 524, color: '#9C27B0', bg: '#FBF0FF', status: 'Active' },
    ];
    this.apply();
  }

  get totalGifts() { return this.categories.reduce((s, c) => s + c.gifts, 0); }
  get totalOrders() { return this.categories.reduce((s, c) => s + c.orders, 0); }

  apply() {
    this.filtered = this.categories.filter(c =>
      (c.name + c.desc).toLowerCase().includes(this.searchText.toLowerCase())
    );
  }
  addCategory() {
    if (!this.newCat.name) { this.showToast('Enter category name'); return; }
    this.categories.unshift({ name: this.newCat.name, image: this.newCat.image || 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=400&q=80', desc: this.newCat.desc || 'New category', gifts: 0, orders: 0, color: this.newCat.color, bg: '#FFF9E6', status: 'Active' });
    this.showForm = false;
    this.newCat = { name: '', image: '', desc: '', color: '#5A0F1B' };
    this.apply();
    this.showToast('Category added 🎉');
  }
  onImageError(event: any) { event.target.src = 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=400&q=80'; }
  toggle(c: any) { c.status = c.status === 'Active' ? 'Hidden' : 'Active'; this.showToast(c.name + ' is ' + c.status); }
  deleteCat(c: any) { if (confirm('Delete ' + c.name + '?')) { this.categories = this.categories.filter(x => x !== c); this.apply(); this.showToast('Category deleted'); } }
  edit(c: any) { this.editing = c; this.showToast('Edit: ' + c.name); }
  showToast(m: string) { this.toast = m; setTimeout(() => this.toast = '', 2800); }
}