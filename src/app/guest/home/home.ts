
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  features = [
    {
      icon: '🎁',
      title: 'Thoughtful Gifts',
      description: 'Discover beautiful gifts for birthdays, anniversaries and every special moment.'
    },
    {
      icon: '💗',
      title: 'Made Personal',
      description: 'Add names, photos and heartfelt messages to make every gift unique.'
    },
    {
      icon: '✨',
      title: 'Beautiful Packaging',
      description: 'Every gift is prepared with care and presented in lovely packaging.'
    }
  ];

  steps = [
    {
      number: '01',
      title: 'Choose a Gift',
      description: 'Explore our collection and find something special.'
    },
    {
      number: '02',
      title: 'Make It Personal',
      description: 'Add your favourite photo, name or personal message.'
    },
    {
      number: '03',
      title: 'Place Your Order',
      description: 'Confirm your gift and get ready to surprise someone.'
    }
  ];
}
