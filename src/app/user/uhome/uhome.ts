import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-uhome',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './uhome.html',
  styleUrl: './uhome.css'
})
export class Uhome {

  categories = [
    { name: 'Birthday', icon: '🎂', color: '#ffe0e6' },
    { name: 'Anniversary', icon: '❤️', color: '#ffe8d6' },
    { name: 'Wedding', icon: '💍', color: '#e0f7ff' },
    { name: 'Thank You', icon: '🎁', color: '#e6ffe6' },
  ];

  gifts = [
    { id: 1, name: 'Personalized Photo Mug', price: 299, oldPrice: 499, image: 'img.jpg', tag: 'Bestseller' },
    { id: 2, name: 'Custom Name Necklace', price: 599, oldPrice: 899, image: 'img3.jpg', tag: 'New' },
    { id: 3, name: 'Photo Memory Box', price: 799, oldPrice: 1199, image: 'img4.jpg', tag: 'Bestseller' },
    { id: 4, name: 'Customized Cushion', price: 449, oldPrice: 699, image: 'img1.jpg', tag: 'Popular' },
    { id: 5, name: 'Personalized Wall Frame', price: 899, oldPrice: 1299, image: 'img2.jpg', tag: 'New' },
    { id: 6, name: 'Surprise Gift Hamper', price: 999, oldPrice: 1499, image: 'img5.jpg', tag: 'Limited' },
  ];

}