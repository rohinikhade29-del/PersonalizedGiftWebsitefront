import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-wishlist',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './wishlist.html',
  styleUrls: ['./wishlist.css']
})
export class Wishlist {
  wishlistItems = [
    { id: 1, name: 'Personalized Gift Box', price: 999, oldPrice: 1299, category: 'Gift Box', tag: 'Bestseller', desc: 'Curated box with photo, candle & a handwritten note.', image: 'luxury1.jpg' },
    { id: 2, name: 'Rose Bouquet & Card', price: 799, oldPrice: 999, category: 'Flowers', tag: 'For Her', desc: 'Fresh blush roses with a premium greeting card.', image: 'red.jpg' },
    { id: 3, name: 'Scented Candle Set', price: 649, oldPrice: 899, category: 'Home Gift', tag: 'New', desc: 'Rose & vanilla candles in a beautiful keepsake jar.', image: 'scented.jpg' },
    { id: 4, name: 'Cuddly Teddy & Chocolates', price: 1199, oldPrice: 1499, category: 'Combo', tag: 'Loved', desc: 'Soft teddy with premium chocolates — perfect combo.', image: 'sweet.jpg' },
    { id: 5, name: 'Custom Photo Mug', price: 499, oldPrice: 699, category: 'Mug', tag: 'Personalised', desc: 'Your favourite photo printed on a premium ceramic mug.', image: 'mug2.jpg' },
    { id: 6, name: 'Chocolate Hamper', price: 899, oldPrice: 1099, category: 'Hamper', tag: 'Sweet', desc: 'Assorted premium chocolates in a luxury gift hamper.', image: 'men1.jpg' },
    { id: 7, name: 'Elegant Jewellery Box', price: 1499, oldPrice: 1899, category: 'Jewellery', tag: 'Premium', desc: 'Velvet jewellery box with name engraved in gold.', image: 'girl.jpg' },
  ];

  addedIds: number[] = [];
  showToast = false;
  toastMsg = '';

  removeFromWishlist(id: number) {
    this.wishlistItems = this.wishlistItems.filter(i => i.id !== id);
  }

  moveToCart(item: any) {
    let cart = JSON.parse(localStorage.getItem('cart') || '[]');
    const exists = cart.find((c: any) => c.id === item.id);
    if (!exists) {
      cart.push({
        id: item.id,
        name: item.name,
        cat: item.category,
        variant: item.tag,
        price: item.price,
        img: item.image,
        qty: 1,
        giftWrap: false
      });
    }
    localStorage.setItem('cart', JSON.stringify(cart));
    this.addedIds.push(item.id);
    this.showToast = true;
    this.toastMsg = item.name + ' added to cart ✓';
    setTimeout(() => this.showToast = false, 3000);
  }
}