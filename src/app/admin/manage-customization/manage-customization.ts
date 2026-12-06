import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage-customisation',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-customization.html',
  styleUrls: ['./manage-customization.css']
})
export class ManageCustomization implements OnInit {
  items: any[] = [];
  filtered: any[] = [];
  searchText = '';
  statusFilter = 'All';
  selected: any = null;
  toast = '';

  ngOnInit() {
    this.items = [
      { id: 'CUS-101', customer: 'Priya Sharma', gift: 'Custom Photo Mug', image: 'aaru.jpg', bg: 'linear-gradient(135deg,#F5D9D9,#E8C97A)', text: 'Happy Birthday Aaru ❤️', font: 'Cursive', color: 'Blush Pink', photo: 'Yes - 2 Photos', note: 'Make name in gold, heart on both sides', price: 899, status: 'Pending', date: '05 Dec 2026' },
      { id: 'CUS-102', customer: 'Aman Khan', gift: 'Personalized Cushion', image: 'jk.jpg', bg: 'linear-gradient(135deg,#FFE9B8,#F5D9D9)', text: 'Mr & Mrs Khan', font: 'Serif Bold', color: 'Maroon', photo: 'Yes - Wedding Photo', note: 'Add date 12.12.2024 below names', price: 1499, status: 'In Progress', date: '05 Dec 2026' },
      { id: 'CUS-103', customer: 'Rahul Verma', gift: 'Name Necklace', image: 'necklace2.jpg', bg: 'linear-gradient(135deg,#FFF3D0,#F5D9D9)', text: 'Ananya', font: 'Script', color: 'Gold', photo: 'No Photo', note: 'Small heart after name', price: 1999, status: 'Approved', date: '04 Dec 2026' },
      { id: 'CUS-104', customer: 'Sneha Patil', gift: 'Gift Hamper Box', image: 'bestie.jpg', bg: 'linear-gradient(135deg,#F5D9D9,#FFF3D0)', text: 'For My Bestie', font: 'Handwritten', color: 'Red + Gold', photo: 'Yes - 4 Photos', note: 'Add chocolates + teddy, ribbon red', price: 2499, status: 'Pending', date: '04 Dec 2026' },
      { id: 'CUS-105', customer: 'Vikram Singh', gift: 'Custom T-Shirt', image: 'tshirt1.jpg', bg: 'linear-gradient(135deg,#E8D9B8,#F5D9D9)', text: 'King Vikram', font: 'Bold', color: 'Black', photo: 'Yes - 1 Photo', note: 'Print on front only, size L', price: 999, status: 'Rejected', date: '03 Dec 2026' },
      { id: 'CUS-106', customer: 'Ananya Iyer', gift: 'Photo Frame', image: 'photoframe1.jpg', bg: 'linear-gradient(135deg,#FFE9B8,#E8C97A)', text: 'Our Memories', font: 'Elegant', color: 'White + Gold', photo: 'Yes - 3 Photos', note: 'Frame in gold, add fairy lights', price: 1299, status: 'In Progress', date: '03 Dec 2026' },
    ];
    this.apply();
  }

  get total() { return this.items.length; }
  get pending() { return this.items.filter(i => i.status === 'Pending').length; }
  get inProgress() { return this.items.filter(i => i.status === 'In Progress').length; }
  get approved() { return this.items.filter(i => i.status === 'Approved').length; }

  setStatus(s: string) { this.statusFilter = s; this.apply(); }
  apply() {
    this.filtered = this.items.filter(i => {
      const s = (i.customer + i.gift + i.text + i.id).toLowerCase().includes(this.searchText.toLowerCase());
      const st = this.statusFilter === 'All' || i.status === this.statusFilter;
      return s && st;
    });
  }
  approve(i: any) { i.status = 'Approved'; this.apply(); this.showToast('Approved ✨ Design sent to production'); }
  reject(i: any) { if (confirm('Reject this customisation?')) { i.status = 'Rejected'; this.apply(); this.showToast('Rejected - customer will be notified'); } }
  startWork(i: any) { i.status = 'In Progress'; this.apply(); this.showToast('Started working on ' + i.gift + ' 🎨'); }
  initials(n: string) { return n.split(' ').map(x => x[0]).join('').toUpperCase(); }
  showToast(m: string) { this.toast = m; setTimeout(() => this.toast = '', 2800); }
}