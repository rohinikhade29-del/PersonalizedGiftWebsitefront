import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage-customization',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-customization.html',
  styleUrls: ['./manage-customization.css']
})
export class ManageCustomization implements OnInit {
  requests: any[] = [];
  filtered: any[] = [];
  filterStatus: string = 'All';
  selected: any = null;

  ngOnInit() {
    this.requests = [
      { id: 'CUS101', user: 'Priya Sharma', gift: 'Custom Photo Mug', message: 'Happy Birthday Bestie', photo: 'mugg.jpg', price: 499, date: '2026-11-14', status: 'Pending' },
      { id: 'CUS102', user: 'Rahul Verma', gift: 'Name Necklace', message: 'Ananya Forever', photo: 'necklace.jpg', price: 1299, date: '2026-11-15', status: 'Approved' },
      { id: 'CUS103', user: 'Aman Khan', gift: 'Custom T-Shirt', message: 'Best Dad in World', photo: 'custom.jpg', price: 799, date: '2026-11-15', status: 'Pending' },
      { id: 'CUS104', user: 'Ananya Iyer', gift: 'Photo Frame', message: 'Our Memories 2026', photo: 'pht.jpg', price: 999, date: '2026-11-16', status: 'Completed' },
    ];
    this.applyFilter();
  }

  get pendingCount() { return this.requests.filter(r => r.status === 'Pending').length; }
  get approvedCount() { return this.requests.filter(r => r.status === 'Approved').length; }
  get completedCount() { return this.requests.filter(r => r.status === 'Completed').length; }

  applyFilter() {
    this.filtered = this.filterStatus === 'All' ? this.requests : this.requests.filter(r => r.status === this.filterStatus);
  }

  setFilter(s: string) { this.filterStatus = s; this.applyFilter(); }
  viewReq(r: any) { this.selected = r; }
  closeView() { this.selected = null; }

  approve(r: any) { r.status = 'Approved'; this.applyFilter(); }
  reject(r: any) { if (confirm('Reject this request?')) { r.status = 'Rejected'; this.applyFilter(); } }
  complete(r: any) { r.status = 'Completed'; this.applyFilter(); }
}