import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './reports.html',
  styleUrls: ['./reports.css']
})
export class Reports implements OnInit {
  offers: any[] = [];
  searchText: string = '';

  ngOnInit() {
    const saved = localStorage.getItem('offers');
    this.offers = saved ? JSON.parse(saved) : [];
  }
  get totalOffers() { return this.offers.length; }
  get activeOffers() { return this.offers.filter(o => o.status === 'active' || o.status === 'Active').length; }
  get pendingOffers() { return this.offers.filter(o => o.status === 'pending' || o.status === 'Pending').length; }
  get expiredOffers() { return this.offers.filter(o => o.status === 'expired' || o.status === 'Expired').length; }

  get filteredOffers() {
    if (!this.searchText) return this.offers;
    const s = this.searchText.toLowerCase();
    return this.offers.filter(o =>
      o.title?.toLowerCase().includes(s) ||
      o.code?.toLowerCase().includes(s)
    );
  }
}