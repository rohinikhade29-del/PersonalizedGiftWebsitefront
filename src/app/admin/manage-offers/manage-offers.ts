import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage-offers',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-offers.html',
  styleUrls: ['./manage-offers.css']
})
export class ManageOffers {
  offers = [
    { id: 1, title: 'Diwali Special', code: 'DIWALI20', discount: '20% OFF', product: 'All Products', validTill: '2026-11-20', status: 'Active' },
    { id: 2, title: 'First Order Offer', code: 'WELCOME10', discount: '10% OFF', product: 'Custom Photo Mug', validTill: '2026-12-31', status: 'Active' },
    { id: 3, title: 'Buy 1 Get 1', code: 'BOGO', discount: 'Buy 1 Get 1 Free', product: 'Custom Photo Cushion', validTill: '2026-11-30', status: 'Pending' },
  ];
  ngOnInit() {
    this.offers = [
      { id: 1, title: 'Diwali Special', code: 'DIWALI20', discount: '20% OFF', product: 'All Products', validTill: '2026-12-31', status: 'Active' },
      { id: 2, title: 'First Order Offer', code: 'WELCOME10', discount: '10% OFF', product: 'Custom Photo Mug', validTill: '2026-12-31', status: 'Active' },
      { id: 3, title: 'Buy 1 Get 1', code: 'BOGO', discount: 'Buy 1 Get 1 Free', product: 'Custom Photo Cushion', validTill: '2026-12-31', status: 'Active' },
    ];
  }

  showForm = false;
  isEditing = false;
  editingId = 0;

  newOffer = { title: '', code: '', discount: '', product: '', validTill: '', status: 'Active' };

  openAddForm() {
    this.isEditing = false;
    this.newOffer = { title: '', code: '', discount: '', product: '', validTill: '', status: 'Active' };
    this.showForm = true;
  }

  editOffer(o: any) {
    this.isEditing = true;
    this.editingId = o.id;
    this.newOffer = { ...o };
    this.showForm = true;
  }

  saveOffer() {
    if (!this.newOffer.title || !this.newOffer.code) {
      alert('Please fill Title and Code');
      return;
    }
    if (this.isEditing) {
      const index = this.offers.findIndex(x => x.id === this.editingId);
      this.offers[index] = { id: this.editingId, ...this.newOffer };
    } else {
      this.offers.push({ id: Date.now(), ...this.newOffer });
    }
    localStorage.setItem('offers', JSON.stringify(this.offers));
    this.showForm = false;
  }

  cancel() { this.showForm = false; }
  searchText = '';

  get filteredOffers() {
    if (!this.searchText) return this.offers;
    return this.offers.filter(o =>
      o.title.toLowerCase().includes(this.searchText.toLowerCase()) ||
      o.code.toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  copyCode(code: string) {
    navigator.clipboard.writeText(code);
    alert('Copied: ' + code);
  }

  deleteOffer(id: number) {
    if (confirm('Delete this offer?')) {
      this.offers = this.offers.filter(o => o.id !== id);
      localStorage.setItem('offers', JSON.stringify('this.offers'));
    }
  }
}