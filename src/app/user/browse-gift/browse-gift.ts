
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-browse-gift',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './browse-gift.html',
  styleUrl: './browse-gift.css'
})
export class BrowseGift {

  searchText = '';
  selectedCategory = 'All Gifts';
  sortBy = 'featured';
  addedMessage = '';

  categories = [
    { name: 'All Gifts', icon: '✧' },
    { name: 'Birthday', icon: '🎂' },
    { name: 'Anniversary', icon: '❤️' },
    { name: 'Wedding', icon: '💍' },
    { name: 'Love', icon: '🌹' },
    { name: 'Friendship', icon: '🦋' },
    { name: 'Self Care', icon: '🧸' }
  ];

  gifts = [
    {
      id: 1,
      name: 'The Forever Memories Box',
      category: 'Anniversary',
      price: 1299,
      oldPrice: 1699,
      tag: 'BESTSELLER',
      image: 'memorybox.jpg',
      description: 'A beautiful collection of memories and little surprises.'
    },
    {
      id: 2,
      name: 'Blush Bloom Hamper',
      category: 'Birthday',
      price: 999,
      oldPrice: 1399,
      tag: 'MOST LOVED',
      image: 'bloom.jpg',
      description: 'A charming floral-inspired surprise for special days.'
    },
    {
      id: 3,
      name: 'The Love Letters Set',
      category: 'Love',
      price: 799,
      oldPrice: 1099,
      tag: 'ROMANTIC PICK',
      image: 'letter.jpg',
      description: 'A thoughtful gift made for meaningful moments.'
    },
    {
      id: 4,
      name: 'Golden Celebration Hamper',
      category: 'Wedding',
      price: 1599,
      oldPrice: 1999,
      tag: 'PREMIUM',
      image: 'golden.jpg',
      description: 'An elegant hamper for celebrations worth remembering.'
    },
    {
      id: 5,
      name: 'Little Joy Gift Box',
      category: 'Friendship',
      price: 699,
      oldPrice: 899,
      tag: 'TRENDING',
      image: 'joy.jpg',
      description: 'A sweet surprise to make someone smile.'
    },
    {
      id: 6,
      name: 'Self Love Essentials',
      category: 'Self Care',
      price: 1199,
      oldPrice: 1499,
      tag: 'NEW ARRIVAL',
      image: 'selflove.jpg',
      description: 'A little collection of comfort, care and happiness.'
    },
    {
      id: 7,
      name: 'Birthday Surprise Box',
      category: 'Birthday',
      price: 899,
      oldPrice: 1199,
      tag: 'POPULAR',
      image: 'special.jpg',
      description: 'Make their birthday feel extra special.'
    },
    {
      id: 8,
      name: 'Elegant Memory Hamper',
      category: 'Anniversary',
      price: 1399,
      oldPrice: 1799,
      tag: 'SPECIAL EDITION',
      image: 'elegant.jpg',
      description: 'A timeless gift for someone who means the world.'
    }
  ];

  get filteredGifts() {
    let result = this.gifts.filter(gift => {
      const matchesCategory =
        this.selectedCategory === 'All Gifts' ||
        gift.category === this.selectedCategory;

      const matchesSearch =
        gift.name.toLowerCase().includes(this.searchText.toLowerCase()) ||
        gift.category.toLowerCase().includes(this.searchText.toLowerCase());

      return matchesCategory && matchesSearch;
    });

    if (this.sortBy === 'low') {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (this.sortBy === 'high') {
      result = [...result].sort((a, b) => b.price - a.price);
    } else if (this.sortBy === 'name') {
      result = [...result].sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }

  selectCategory(category: string) {
    this.selectedCategory = category;
  }

  addToCart(gift: any) {
    const cart = JSON.parse(localStorage.getItem('wrapwishCart') || '[]');

    const existingItem = cart.find((item: any) => item.id === gift.id);

    if (existingItem) {
      existingItem.quantity = (existingItem.quantity || 1) + 1;
    } else {
      cart.push({
        ...gift,
        quantity: 1
      });
    }

    localStorage.setItem('wrapwishCart', JSON.stringify(cart));

    this.addedMessage = gift.name + ' added to your bag!';

    setTimeout(() => {
      this.addedMessage = '';
    }, 2500);
  }
}
