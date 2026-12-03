import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-view-gifts',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './view-gifts.html',
  styleUrls: ['./view-gifts.css']
})
export class ViewGifts {
  gifts = [
    { id: 1, name: 'Personalized Photo Mug', image: 'mug.jpg.jpeg', desc: 'Your photo printed - Best for Birthday', price: 299, tag: 'Bestseller' },
    { id: 2, name: 'Luxury Gift Hamper', image: 'hamper copy.jpg', desc: 'Gold Chocolates + Cake + Pink Roses + Black Basket', price: 1500, tag: 'Premium' },
    { id: 3, name: 'Photo Cushion', image: 'cushion.jpg', desc: 'Soft cushion with your favourite photo', price: 399, tag: 'Cozy' },
    { id: 4, name: 'Photo Frame', image: 'frame.jpg', desc: 'Frame for your best memory', price: 540, tag: 'Classic' },
    { id: 5, name: 'Custom T-Shirt', image: 'tshirt.jpg', desc: 'Print your photo / name on T-Shirt', price: 499, tag: 'Trendy' },
    { id: 6, name: 'Photo Keychain', image: 'keychain.jpg', desc: 'Small gift, big love - Carry photo everywhere', price: 199, tag: 'Cute' },
  ];

  banner = 'box1.jpg';

  addToCart(gift: any) {
    alert('Added to Cart! ' + gift.name);
  }
}