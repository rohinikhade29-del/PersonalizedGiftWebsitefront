import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage-users',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-users.html',
  styleUrls: ['./manage-users.css']
})
export class ManageUsers implements OnInit {
  users: any[] = [];
  filteredUsers: any[] = [];
  searchText: string = '';
  filterStatus: string = 'All';
  selectedUser: any = null;

  ngOnInit() {
    this.users = [
      { id: 1, name: 'Priya Sharma', email: 'priya@gmail.com', phone: '9876543210', city: 'Ballarpur', orders: 5, joined: '2026-01-10', status: 'Active' },
      { id: 2, name: 'Rahul Verma', email: 'rahul@gmail.com', phone: '9123456789', city: 'Chandrapur', orders: 2, joined: '2026-02-15', status: 'Active' },
      { id: 3, name: 'Ananya Iyer', email: 'ananya@gmail.com', phone: '9988776655', city: 'Nagpur', orders: 0, joined: '2026-03-01', status: 'Blocked' },
      { id: 4, name: 'Aman Khan', email: 'aman@gmail.com', phone: '9876501234', city: 'Ballarpur', orders: 8, joined: '2025-12-20', status: 'Active' },
    ];
    this.applyFilter();
  }

  get totalUsers() { return this.users.length; }
  get activeUsers() { return this.users.filter(u => u.status === 'Active').length; }
  get blockedUsers() { return this.users.filter(u => u.status === 'Blocked').length; }

  applyFilter() {
    this.filteredUsers = this.users.filter(u => {
      const matchesSearch = u.name.toLowerCase().includes(this.searchText.toLowerCase()) || u.email.toLowerCase().includes(this.searchText.toLowerCase());
      const matchesStatus = this.filterStatus === 'All' || u.status === this.filterStatus;
      return matchesSearch && matchesStatus;
    });
  }

  viewUser(user: any) { this.selectedUser = user; }
  closeView() { this.selectedUser = null; }

  toggleBlock(user: any) {
    user.status = user.status === 'Active' ? 'Blocked' : 'Active';
    this.applyFilter();
  }

  deleteUser(id: number) {
    if (confirm('Are you sure you want to delete this user?')) {
      this.users = this.users.filter(u => u.id !== id);
      this.applyFilter();
    }
  }
}