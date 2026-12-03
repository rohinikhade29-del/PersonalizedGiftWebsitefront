import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-customize-gift',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './customize-gift.html',
  styleUrl: './customize-gift.css'
})
export class UserCustomizeGift implements OnInit {
  customName: string = '';
  customMessage: string = '';
  fromName: string = '';
  selectedColor: string = '#fdf0f3';
  wrapping: string = 'Luxury';
  wrapPrice: number = 99;
  deliveryDate: string = '';
  occasion: string = 'Birthday';
  occasions: string[] = ['Birthday', 'Anniversary', 'Wedding', 'Thank You', 'Love'];
  qty: number = 1;

  colors: string[] = ['#fdf0f3', '#22101a', '#a12a52', '#c9a24b', '#e8f5e9', '#e3f2fd'];

  wrappings: any[] = [
    { name: 'None', price: 0, emoji: '📦' },
    { name: 'Luxury', price: 99, emoji: '🎁' },
    { name: 'Premium Box', price: 199, emoji: '💝' },
    { name: 'Royal', price: 299, emoji: '👑' },
  ];

  gifts: any[] = [
    { name: 'Photo Mug', price: 499, image: 'cup.jpg' },
    { name: 'Photo Frame', price: 899, image: 'custome.jpg' },
    { name: 'Gift Box', price: 1299, image: 'gifthamper.jpg' },
    { name: 'Rose Bouquet', price: 999, image: 'rosee.jpg' },
    { name: 'Chocolate Box', price: 699, image: 'chocolate.jpg' },
    { name: 'Teddy Bear', price: 1099, image: 'teddy.jpg' },
  ];

  selectedGift: any = this.gifts[0];
  previewImage: string = this.selectedGift.image;

  constructor(private router: Router, private route: ActivatedRoute) { }

  ngOnInit(): void {
    this.route.queryParams.subscribe(params => {
      const giftName = params['gift'];
      if (giftName) {
        const found = this.gifts.find(g => g.name.toLowerCase().includes(giftName.toLowerCase()));
        if (found) { this.selectedGift = found; this.previewImage = found.image; }
      }
    });
  }

  get totalPrice(): number {
    return (this.selectedGift.price + this.wrapPrice) * this.qty;
  }

  selectGift(g: any): void {
    this.selectedGift = g;
    if (!this.previewImage.startsWith('data:')) this.previewImage = g.image;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  selectWrap(w: any): void { this.wrapping = w.name; this.wrapPrice = w.price; }

  onPhoto(event: any): void {
    const file = event.target.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => this.previewImage = reader.result as string;
    reader.readAsDataURL(file);
  }

  addToCart(): void {
    if (!this.customName) { alert('Please enter a name for your gift! 💝'); return; }
    const item = {
      name: this.selectedGift.name + ' (Customized)',
      price: this.totalPrice,
      image: this.previewImage,
      customName: this.customName,
      customMessage: this.customMessage,
      fromName: this.fromName,
      color: this.selectedColor,
      wrapping: this.wrapping,
      deliveryDate: this.deliveryDate,
      occasion: this.occasion,
      qty: this.qty
    };
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    cart.push(item);
    localStorage.setItem('cart', JSON.stringify(cart));
    alert('Customized Gift Added to Cart! 🎁✨');
    this.router.navigate(['/cart']);
  }

  reset(): void {
    this.customName = ''; this.customMessage = ''; this.fromName = '';
    this.selectedColor = '#fdf0f3'; this.wrapping = 'Luxury'; this.wrapPrice = 99;
    this.selectedGift = this.gifts[0]; this.previewImage = this.selectedGift.image;
    this.deliveryDate = ''; this.occasion = 'Birthday'; this.qty = 1;
  }
}