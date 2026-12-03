import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-customize-gift',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './customize-gift.html',
  styleUrls: ['./customize-gift.css']
})
export class CustomizeGift {
  boxes = [
    { name: 'Love Box 💌', desc: 'Roses, Chocolates & Love Letter', price: 599, emoji: '💝' },
    { name: 'Birthday Box 🎂', desc: 'Cake, Balloons & Surprise', price: 699, emoji: '🎂' },
    { name: 'Shaadi Box 💍', desc: 'Premium Wedding Special', price: 799, emoji: '💍' },
    { name: 'Bestie Box 👯', desc: 'Fun, Photos & Memories', price: 549, emoji: '🎀' },
  ];

  themes = [
    { name: 'Baby Pink 💖', color: 'linear-gradient(160deg,#FF8FAB,#FFB3C6)' },
    { name: 'Lavender 💜', color: 'linear-gradient(160deg,#7C5CFF,#9B7BFF)' },
    { name: 'Peach 🍑', color: 'linear-gradient(160deg,#FF7A50,#FF9A7A)' },
    { name: 'Mint 🌿', color: 'linear-gradient(160deg,#2E9E6B,#4FC48A)' },
  ];

  occasions = ['💌 Love', '🎂 Birthday', '💍 Shaadi', '👯 Bestie', '🎓 Success', '🙏 Thank You'];

  selectedBox: any = this.boxes[0];
  selectedTheme = this.themes[0].color;
  yourName = '';
  yourMessage = '';
  occasion = '💌 Love';
  photoUrl = '';

  get totalPrice() { return this.selectedBox ? this.selectedBox.price : 0; }

  selectBox(box: any) { this.selectedBox = box; }

  onPhoto(event: any) {
    const file = event.target.files[0];
    if (file) this.photoUrl = URL.createObjectURL(file);
  }

  addToCart() {
    alert(`🎉 Added! ${this.selectedBox.name} for ${this.yourName || 'Your Love'} - ₹${this.totalPrice}`);
  }
}