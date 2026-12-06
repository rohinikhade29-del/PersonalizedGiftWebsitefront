import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage-reviews',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-reviews.html',
  styleUrls: ['./manage-reviews.css']
})
export class ManageReviews implements OnInit {
  reviews: any[] = [];
  filtered: any[] = [];
  searchText = '';
  ratingFilter = 'All';
  statusFilter = 'All';
  selected: any = null;
  replyText = '';
  toast = '';

  ngOnInit() {
    this.reviews = [
      { id: 1, name: 'Priya Sharma', gift: 'Custom Photo Mug ☕', rating: 5, text: 'My sister cried when she saw her photo on the mug! Quality is so premium, print is perfect. Best gift ever!', date: '05 Dec 2026', status: 'Approved', reply: '', helpful: 24 },
      { id: 2, name: 'Aman Khan', gift: 'Personalized Cushion 🧸', rating: 5, text: 'Ordered for our anniversary. Cushion is super soft and photo is very clear. Delivery was 1 day early!', date: '04 Dec 2026', status: 'Approved', reply: 'Thank you Aman! 💝', helpful: 18 },
      { id: 3, name: 'Rahul Verma', gift: 'Name Necklace 💌', rating: 4, text: 'Necklace looks beautiful, chain quality is good. Packing could be a little better but overall loved it.', date: '04 Dec 2026', status: 'Pending', reply: '', helpful: 9 },
      { id: 4, name: 'Sneha Patil', gift: 'Gift Hamper Box 🎀', rating: 5, text: 'My bestie loved the hamper! Chocolates, teddy, photos - everything was perfectly arranged. Worth every rupee.', date: '03 Dec 2026', status: 'Pending', reply: '', helpful: 31 },
      { id: 5, name: 'Vikram Singh', gift: 'Custom T-Shirt 👕', rating: 2, text: 'Size was a little small, print faded after 1 wash. Expected better quality for this price.', date: '03 Dec 2026', status: 'Pending', reply: '', helpful: 5 },
      { id: 6, name: 'Ananya Iyer', gift: 'Photo Frame 🖼️', rating: 5, text: 'Frame with fairy lights is magical! It looks so beautiful at night. Everyone asks where I got it from.', date: '02 Dec 2026', status: 'Approved', reply: '', helpful: 27 },
    ];
    this.apply();
  }

  get total() { return this.reviews.length; }
  get avg() { return (this.reviews.reduce((s, r) => s + r.rating, 0) / this.reviews.length).toFixed(1); }
  get pending() { return this.reviews.filter(r => r.status === 'Pending').length; }
  get fiveStar() { return this.reviews.filter(r => r.rating === 5).length; }
  dist(star: number) { return Math.round((this.reviews.filter(r => r.rating === star).length / this.total) * 100); }
  setRating(r: string) { this.ratingFilter = r; this.apply(); }
  setStatus(s: string) { this.statusFilter = s; this.apply(); }
  apply() {
    this.filtered = this.reviews.filter(r => {
      const s = (r.name + r.gift + r.text).toLowerCase().includes(this.searchText.toLowerCase());
      const ra = this.ratingFilter === 'All' || r.rating === +this.ratingFilter;
      const st = this.statusFilter === 'All' || r.status === this.statusFilter;
      return s && ra && st;
    });
  }
  stars(n: number) { return '★'.repeat(n) + '☆'.repeat(5 - n); }
  initials(n: string) { return n.split(' ').map(x => x[0]).join('').toUpperCase(); }
  approve(r: any) { r.status = 'Approved'; this.apply(); this.showToast('Review published ✨'); }
  reject(r: any) { if (confirm('Hide this review?')) { r.status = 'Hidden'; this.apply(); this.showToast('Review hidden'); } }
  markHelpful(r: any) { r.helpful++; this.showToast('Marked as helpful 👍'); }
  sendReply() {
    if (!this.replyText.trim()) return;
    this.selected.reply = this.replyText;
    this.showToast('Reply sent to ' + this.selected.name + ' 💌');
    this.replyText = '';
    this.selected = null;
  }
  showToast(m: string) { this.toast = m; setTimeout(() => this.toast = '', 2800); }
}