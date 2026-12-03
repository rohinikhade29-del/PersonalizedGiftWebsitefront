
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-preview-gift',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './preview-gift.html',
  styleUrls: ['./preview-gift.css']
})
export class PreviewGift implements OnInit {

  gift: any = null;
  quantity = 1;
  selectedImage = '';
  galleryImages: string[] = [];

  moreGifts = [
    {
      name: 'Luxury Pink Box',
      price: 499,
      rating: 4.8,
      description: 'An elegant pink gift box with beautiful golden wrapping.',
      image: 'care.jpg'
    },
    {
      name: 'Romantic Surprise Box',
      price: 599,
      rating: 4.9,
      description: 'A thoughtful surprise to make special moments memorable.',
      image: 'plant.jpg'
    },
    {
      name: 'Birthday Special Box',
      price: 449,
      rating: 4.7,
      description: 'A cheerful gift collection for unforgettable birthdays.',
      image: 'birthday.jpg'
    },
    {
      name: 'Premium Gift Box',
      price: 699,
      rating: 4.9,
      description: 'A premium gift with beautiful and elegant packaging.',
      image: 'pre.jpg'
    }
  ];

  constructor(private router: Router) { }

  ngOnInit(): void {
    const data = localStorage.getItem('selectedGift');

    if (data) {
      this.gift = JSON.parse(data);

      this.quantity = Number(this.gift.quantity) || 1;

      if (this.gift.image) {
        this.galleryImages = [
          this.gift.image,
          'pri.jpg',

        ];

        this.selectedImage = this.gift.image;
      }
    }
  }

  get totalAmount(): number {
    return (Number(this.gift?.price) || 0) * this.quantity;
  }

  get personalizedMessage(): string {
    const description = this.gift?.description || '';
    const match = description.match(/Message:([^|]*)/);

    return match ? match[1].trim() : description;
  }

  changeImage(image: string): void {
    this.selectedImage = image;
  }

  increaseQuantity(): void {
    this.quantity++;
  }

  decreaseQuantity(): void {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  editGift(): void {
    this.router.navigate(['/user/customize-gift']);
  }

  confirmGift(): void {
    if (!this.gift) return;

    const confirmedGift = {
      ...this.gift,
      quantity: this.quantity,
      totalAmount: this.totalAmount
    };

    localStorage.setItem(
      'confirmedGift',
      JSON.stringify(confirmedGift)
    );

    alert('Your gift has been confirmed successfully!');
  }

  selectGift(item: any): void {
    this.gift = {
      name: item.name,
      price: item.price,
      rating: item.rating,
      description: item.description,
      image: item.image
    };

    this.quantity = 1;
    this.selectedImage = item.image;
    this.galleryImages = [item.image];

    localStorage.setItem(
      'selectedGift',
      JSON.stringify(this.gift)
    );

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }
}
