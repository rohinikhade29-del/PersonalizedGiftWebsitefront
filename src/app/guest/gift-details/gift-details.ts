import { Component } from '@angular/core';
import { Router } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-gift-details',
  styleUrl: './gift-details.css',
  templateUrl: './gift-details.html',
})
export class GiftDetails {
  myQuantity: number = 1;

  plus(step: number = 1) {
    this.myQuantity = this.myQuantity + step;
  }

  minus(step: number = 1) {
    if (this.myQuantity > 1) {
      this.myQuantity = this.myQuantity - step;
    }
    if (this.myQuantity < 1) {
      this.myQuantity = 1;
    }
  }
  addToCart() {
    alert('Added to Cart! Qty: ' + this.myQuantity);
  }

  buyNow() {
    alert('Buy Now! Qty: ' + this.myQuantity);
  }
}
