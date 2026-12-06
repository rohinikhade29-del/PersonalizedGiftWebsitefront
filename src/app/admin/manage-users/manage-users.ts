
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface User {
  id: string;
  name: string;
  initials: string;
  email: string;
  joined: string;
  status: 'Active' | 'Blocked';
  color: string;
}

@Component({
  selector: 'app-manage-users',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './manage-users.html',
  styleUrls: ['./manage-users.css']
})
export class ManageUsers {

  searchTerm = '';
  statusFilter = 'All';
  selectedUser: User | null = null;
  message = '';

  users: User[] = [
    {
      id: 'WW001',
      name: 'Aarav Sharma',
      initials: 'AS',
      email: 'aarav.sharma@example.com',
      joined: '02 Dec 2026',
      status: 'Active',
      color: '#e9d5c2'
    },
    {
      id: 'WW002',
      name: 'Ananya Patil',
      initials: 'AP',
      email: 'ananya.patil@example.com',
      joined: '28 Nov 2026',
      status: 'Active',
      color: '#d9e3d2'
    },
    {
      id: 'WW003',
      name: 'Riya Deshmukh',
      initials: 'RD',
      email: 'riya.d@example.com',
      joined: '24 Nov 2026',
      status: 'Active',
      color: '#ead8e3'
    },
    {
      id: 'WW004',
      name: 'Vivaan Joshi',
      initials: 'VJ',
      email: 'vivaan.j@example.com',
      joined: '20 Nov 2026',
      status: 'Blocked',
      color: '#e4d8c9'
    },
    {
      id: 'WW005',
      name: 'Ishita Kulkarni',
      initials: 'IK',
      email: 'ishita.k@example.com',
      joined: '15 Nov 2026',
      status: 'Active',
      color: '#d9dce9'
    },
    {
      id: 'WW006',
      name: 'Kabir Shah',
      initials: 'KS',
      email: 'kabir.shah@example.com',
      joined: '10 Nov 2026',
      status: 'Active',
      color: '#e8dfc7'
    },
    {
      id: 'WW007',
      name: 'Meera Pawar',
      initials: 'MP',
      email: 'meera.p@example.com',
      joined: '05 Nov 2026',
      status: 'Blocked',
      color: '#ead7d2'
    },
    {
      id: 'WW008',
      name: 'Reyansh More',
      initials: 'RM',
      email: 'reyansh.m@example.com',
      joined: '01 Nov 2026',
      status: 'Active',
      color: '#d5e3e0'
    }
  ];

  get totalUsers(): number {
    return this.users.length;
  }

  get activeUsers(): number {
    return this.users.filter(user => user.status === 'Active').length;
  }

  get blockedUsers(): number {
    return this.users.filter(user => user.status === 'Blocked').length;
  }

  get newUsers(): number {
    return this.users.filter(user =>
      new Date('2026-11-20') <= this.parseDate(user.joined)
    ).length;
  }

  get filteredUsers(): User[] {
    const search = this.searchTerm.toLowerCase().trim();

    return this.users.filter(user => {
      const matchesSearch =
        user.name.toLowerCase().includes(search) ||
        user.email.toLowerCase().includes(search) ||
        user.id.toLowerCase().includes(search);

      const matchesStatus =
        this.statusFilter === 'All' ||
        user.status === this.statusFilter;

      return matchesSearch && matchesStatus;
    });
  }

  onSearch(event: Event): void {
    this.searchTerm = (event.target as HTMLInputElement).value;
  }

  onFilter(event: Event): void {
    this.statusFilter = (event.target as HTMLSelectElement).value;
  }

  resetFilters(): void {
    this.searchTerm = '';
    this.statusFilter = 'All';
  }

  viewUser(user: User): void {
    this.selectedUser = user;
  }

  closeDetails(): void {
    this.selectedUser = null;
  }

  toggleStatus(user: User): void {
    user.status = user.status === 'Active' ? 'Blocked' : 'Active';

    this.showMessage(
      user.name + ' account is now ' + user.status.toLowerCase() + '.'
    );
  }

  deleteUser(user: User): void {
    const confirmed = window.confirm(
      'Are you sure you want to delete ' + user.name + '?'
    );

    if (!confirmed) {
      return;
    }

    this.users = this.users.filter(item => item.id !== user.id);

    if (this.selectedUser?.id === user.id) {
      this.selectedUser = null;
    }

    this.showMessage('User removed from this demo directory.');
  }

  private parseDate(date: string): Date {
    const [day, month, year] = date.split(' ');
    const monthNumber = new Date(`${month} 1, ${year}`).getMonth();

    return new Date(Number(year), monthNumber, Number(day));
  }

  private showMessage(text: string): void {
    this.message = text;

    setTimeout(() => {
      this.message = '';
    }, 3000);
  }
}
