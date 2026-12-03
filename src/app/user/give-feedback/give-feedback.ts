import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-give-feedback',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './give-feedback.html',
  styleUrl: './give-feedback.css'
})
export class GiveFeedback {

  feedback = {
    name: '',
    email: '',
    rating: 5,
    category: '',
    message: ''
  };

  submitted = false;

  setRating(value: number) {
    this.feedback.rating = value;
  }

  selectRating(value: number) {
    this.feedback.rating = value;
  }

  submitFeedback() {
    if (!this.feedback.name || !this.feedback.email || !this.feedback.message) {
      alert('Please fill all fields');
      return;
    }

    fetch('http://localhost:5000/api/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(this.feedback)
    })
      .then(res => res.json())
      .then(() => {
        alert('Thank you! Your feedback has been sent.');
        this.submitted = true;
        this.feedback = {
          name: '',
          email: '',
          rating: 5,
          category: '',
          message: ''
        };
      })
      .catch(() => {
        alert('Failed to send. Is backend running?');
      });
  }

  resetFeedback() {
    this.feedback = {
      name: '',
      email: '',
      rating: 5,
      category: '',
      message: ''
    };
    this.submitted = false;
  }

}