
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage-gifts',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-gifts.html',
  styleUrl: './manage-gifts.css'
})
export class ManageGifts implements OnInit {

  gifts: any[] = [];

  gift = {
    name: '',
    price: '',
    category: '',
    image: '',
    description: ''
  };

  editingId: number | null = null;

  ngOnInit(): void {
    this.loadGifts();
  }

  loadGifts(): void {
    this.gifts = JSON.parse(localStorage.getItem('products') || '[]');
  }

  saveGift(): void {

    if (
      !this.gift.name ||
      !this.gift.price ||
      !this.gift.category ||
      !this.gift.image ||
      !this.gift.description
    ) {
      alert('Please fill in all the details.');
      return;
    }

    if (Number(this.gift.price) <= 0) {
      alert('Please enter a valid price.');
      return;
    }

    if (this.editingId !== null) {

      const index = this.gifts.findIndex(
        item => item.id === this.editingId
      );

      if (index !== -1) {
        this.gifts[index] = {
          ...this.gift,
          id: this.editingId,
          price: Number(this.gift.price)
        };
      }

      alert('Gift updated successfully!');

    } else {

      const newGift = {
        ...this.gift,
        id: Date.now(),
        price: Number(this.gift.price)
      };

      this.gifts.push(newGift);
      alert('Gift added successfully!');
    }

    this.saveToStorage();
    this.resetForm();
  }

  editGift(item: any): void {
    this.gift = {
      name: item.name,
      price: String(item.price),
      category: item.category,
      image: item.image,
      description: item.description
    };

    this.editingId = item.id;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  deleteGift(id: number): void {
    if (confirm('Are you sure you want to delete this gift?')) {
      this.gifts = this.gifts.filter(item => item.id !== id);
      this.saveToStorage();
      alert('Gift deleted successfully!');
    }
  }

  saveToStorage(): void {
    localStorage.setItem('products', JSON.stringify(this.gifts));
  }

  resetForm(): void {
    this.gift = {
      name: '',
      price: '',
      category: '',
      image: '',
      description: ''
    };

    this.editingId = null;
  }
}
