import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage-offers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-offers.html',
  styleUrls: ['./manage-offers.css']
})
export class ManageOffers implements OnInit {
  offers: any[] = [];
  filtered: any[] = [];
  searchText = '';
  statusFilter = 'All';
  showForm = false;
  toast = '';
  newOffer: any = { code: '', title: '', discount: '', type: '%', min: '', expiry: '', limit: '' };

  ngOnInit() {
    this.offers = [
      { code: 'LOVE20', title: 'Valentine Special - 20% Off All Gifts', discount: '20%', type: '%', min: 999, expiry: '14 Feb 2027', limit: 500, used: 342, status: 'Active', bg: 'linear-gradient(135deg,#5A0F1B,#B01A2E)' },
      { code: 'FIRST100', title: 'First Order - Flat ₹100 Off', discount: '₹100', type: '₹', min: 499, expiry: '31 Dec 2026', limit: 1000, used: 721, status: 'Active', bg: 'linear-gradient(135deg,#E8C97A,#B8921A)' },
      { code: 'BIRTHDAY25', title: 'Birthday Surprise - 25% Off', discount: '25%', type: '%', min: 1499, expiry: '31 Dec 2026', limit: 300, used: 112, status: 'Active', bg: 'linear-gradient(135deg,#FF8A9A,#B01A2E)' },
      { code: 'DIWALI50', title: 'Diwali Dhamaka - 50% Off', discount: '50%', type: '%', min: 1999, expiry: '20 Oct 2026', limit: 200, used: 200, status: 'Expired', bg: 'linear-gradient(135deg,#666,#999)' },
      { code: 'FREESHIP', title: 'Free Delivery On All Orders', discount: 'FREE', type: 'FREE', min: 0, expiry: '31 Jan 2027', limit: 2000, used: 890, status: 'Active', bg: 'linear-gradient(135deg,#1A7A3A,#4CAF50)' },
    ];
    this.apply();
  }

  get total() { return this.offers.length; }
  get active() { return this.offers.filter(o => o.status === 'Active').length; }
  get totalUsed() { return this.offers.reduce((s, o) => s + o.used, 0); }

  setStatus(s: string) { this.statusFilter = s; this.apply(); }
  apply() {
    this.filtered = this.offers.filter(o => {
      const s = (o.code + o.title).toLowerCase().includes(this.searchText.toLowerCase());
      const st = this.statusFilter === 'All' || o.status === this.statusFilter;
      return s && st;
    });
  }
  copyCode(code: string) { navigator.clipboard.writeText(code); this.showToast('Copied ' + code + ' 📋'); }
  toggle(o: any) { o.status = o.status === 'Active' ? 'Paused' : 'Active'; this.apply(); this.showToast(o.code + ' is now ' + o.status); }
  deleteOffer(o: any) { if (confirm('Delete ' + o.code + '?')) { this.offers = this.offers.filter(x => x !== o); this.apply(); this.showToast('Offer deleted'); } }
  createOffer() {
    if (!this.newOffer.code || !this.newOffer.title) { this.showToast('Fill code & title'); return; }
    this.offers.unshift({ code: this.newOffer.code.toUpperCase(), title: this.newOffer.title, discount: this.newOffer.discount + this.newOffer.type, type: this.newOffer.type, min: +this.newOffer.min || 0, expiry: this.newOffer.expiry || '31 Dec 2026', limit: +this.newOffer.limit || 100, used: 0, status: 'Active', bg: 'linear-gradient(135deg,#5A0F1B,#B01A2E)' });
    this.showForm = false;
    this.newOffer = { code: '', title: '', discount: '', type: '%', min: '', expiry: '', limit: '' };
    this.apply();
    this.showToast('New offer created 🎉');
  }
  progress(o: any) { return Math.min(100, Math.round((o.used / o.limit) * 100)); }
  showToast(m: string) { this.toast = m; setTimeout(() => this.toast = '', 2800); }
}