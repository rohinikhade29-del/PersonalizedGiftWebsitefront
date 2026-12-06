import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage-gifts',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-gifts.html',
  styleUrls: ['./manage-gifts.css']
})
export class ManageGifts implements OnInit {
  gifts: any[] = [];
  filtered: any[] = [];
  searchText = '';
  catFilter = 'All';
  showForm = false;
  toast = '';
  newGift: any = { name: '', price: '', oldPrice: '', category: 'Personalized', image: '', stock: '' };
  editing: any = null;

  cats = ['All', 'Birthday', 'Anniversary', 'Wedding', 'For Her', 'For Him', 'Personalized', 'Festival'];

  ngOnInit() {
    this.gifts = [
      { name: 'Custom Photo Mug', price: 499, oldPrice: 799, category: 'Personalized', image: 'cutemug.jpg', stock: 42, sold: 342, rating: 4.9, tag: 'BESTSELLER', status: 'In Stock' },
      { name: 'Love Photo Frame', price: 899, oldPrice: 1299, category: 'Anniversary', image: 'photoframe.jpg', stock: 18, sold: 268, rating: 4.8, tag: 'LOVED', status: 'In Stock' },
      { name: 'Birthday Surprise Box', price: 1299, oldPrice: 1999, category: 'Birthday', image: 'surprisebox.jpg', stock: 0, sold: 412, rating: 5.0, tag: 'NEW', status: 'Out of Stock' },
      { name: 'Couple Name Necklace', price: 1499, oldPrice: 2199, category: 'For Her', image: 'necklace1.jpg', stock: 25, sold: 186, rating: 4.7, tag: '', status: 'In Stock' },
      { name: 'Luxury Gift Hamper', price: 2499, oldPrice: 3499, category: 'Festival', image: 'luxurygift.jpg', stock: 12, sold: 154, rating: 4.9, tag: 'PREMIUM', status: 'In Stock' },
      { name: 'Personalized Cushion', price: 699, oldPrice: 999, category: 'Personalized', image: 'cushion1.jpg', stock: 36, sold: 298, rating: 4.8, tag: '', status: 'In Stock' },
      { name: 'Wedding Couple Showpiece', price: 1999, oldPrice: 2999, category: 'Wedding', image: 'showpiece.jpg', stock: 8, sold: 98, rating: 4.9, tag: 'LIMITED', status: 'Low Stock' },
      { name: 'Mens Grooming Kit', price: 1099, oldPrice: 1599, category: 'For Him', image: 'groomingkit.jpg', stock: 54, sold: 221, rating: 4.6, tag: '', status: 'In Stock' },
    ];
    this.apply();
  }

  get total() { return this.gifts.length; }
  get inStock() { return this.gifts.filter(g => g.status !== 'Out of Stock').length; }
  get totalSold() { return this.gifts.reduce((s, g) => s + g.sold, 0); }

  setCat(c: string) { this.catFilter = c; this.apply(); }
  apply() {
    this.filtered = this.gifts.filter(g => {
      const s = (g.name + g.category).toLowerCase().includes(this.searchText.toLowerCase());
      const c = this.catFilter === 'All' || g.category === this.catFilter;
      return s && c;
    });
  }
  discount(g: any) { return Math.round((1 - g.price / g.oldPrice) * 100); }
  onImageError(e: any) { e.target.src = 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600&q=80'; }
  addGift() {
    if (!this.newGift.name || !this.newGift.price) { this.showToast('Enter name & price'); return; }
    this.gifts.unshift({ name: this.newGift.name, price: +this.newGift.price, oldPrice: +this.newGift.oldPrice || +this.newGift.price + 200, category: this.newGift.category, image: this.newGift.image || 'https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600&q=80', stock: +this.newGift.stock || 10, sold: 0, rating: 5.0, tag: 'NEW', status: 'In Stock' });
    this.showForm = false;
    this.newGift = { name: '', price: '', oldPrice: '', category: 'Personalized', image: '', stock: '' };
    this.apply();
    this.showToast('Gift added to shop 🎁');
  }
  toggleStock(g: any) { g.status = g.status === 'Out of Stock' ? 'In Stock' : 'Out of Stock'; if (g.status === 'In Stock' && g.stock === 0) g.stock = 10; this.showToast(g.name + ' - ' + g.status); }
  deleteGift(g: any) { if (confirm('Delete ' + g.name + '?')) { this.gifts = this.gifts.filter(x => x !== g); this.apply(); this.showToast('Gift deleted'); } }
  showToast(m: string) { this.toast = m; setTimeout(() => this.toast = '', 2800); }
}