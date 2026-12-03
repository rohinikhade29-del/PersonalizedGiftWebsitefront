
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

interface UserProfile {
  name: string;
  email: string;
  phone: string;
  city: string;
  address: string;
  pincode: string;
}

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './profile.html',
  styleUrl: './profile.css'
})
export class Profile implements OnInit {

  isEditing = false;

  profile: UserProfile = {
    name: '',
    email: '',
    phone: '',
    city: '',
    address: '',
    pincode: ''
  };

  private originalProfile: UserProfile = { ...this.profile };

  totalOrders = 0;
  deliveredOrders = 0;
  wishlistCount = 0;

  ngOnInit(): void {
    this.loadProfile();
    this.loadStatistics();
  }

  // LOAD PROFILE DETAILS
  loadProfile(): void {
    try {
      const savedProfile = localStorage.getItem('userProfile');

      if (savedProfile) {
        this.profile = {
          ...this.profile,
          ...JSON.parse(savedProfile)
        };
      }
    } catch (error) {
      console.error('Unable to load profile:', error);
    }

    this.originalProfile = { ...this.profile };
  }

  // GET USER INITIALS
  getInitials(): string {
    if (!this.profile.name || !this.profile.name.trim()) {
      return 'WW';
    }

    const words = this.profile.name.trim().split(/\s+/);

    if (words.length === 1) {
      return words[0].substring(0, 2).toUpperCase();
    }

    return (
      words[0].charAt(0) +
      words[words.length - 1].charAt(0)
    ).toUpperCase();
  }

  // EDIT PROFILE
  startEditing(): void {
    this.originalProfile = { ...this.profile };
    this.isEditing = true;
  }

  // CANCEL EDITING
  cancelEditing(): void {
    this.profile = { ...this.originalProfile };
    this.isEditing = false;
  }

  // SAVE PROFILE
  saveProfile(): void {
    if (!this.profile.name.trim()) {
      alert('Please enter your full name.');
      return;
    }

    try {
      localStorage.setItem(
        'userProfile',
        JSON.stringify(this.profile)
      );

      this.originalProfile = { ...this.profile };
      this.isEditing = false;

      alert('Your profile has been updated successfully!');
    } catch (error) {
      console.error('Unable to save profile:', error);
      alert('Unable to save your profile. Please try again.');
    }
  }

  // LOAD ORDER AND WISHLIST STATISTICS
  loadStatistics(): void {
    try {
      const orders = JSON.parse(
        localStorage.getItem('orders') || '[]'
      );

      const wishlist = JSON.parse(
        localStorage.getItem('wishlist') ||
        localStorage.getItem('wishlistItems') ||
        '[]'
      );

      if (Array.isArray(orders)) {
        this.totalOrders = orders.length;

        this.deliveredOrders = orders.filter((order: any) => {
          const status = (
            order.orderStatus ||
            order.status ||
            ''
          ).toString().toLowerCase();

          return status === 'delivered';
        }).length;
      }

      this.wishlistCount = Array.isArray(wishlist)
        ? wishlist.length
        : 0;

    } catch (error) {
      console.error('Unable to load account statistics:', error);

      this.totalOrders = 0;
      this.deliveredOrders = 0;
      this.wishlistCount = 0;
    }
  }
}
