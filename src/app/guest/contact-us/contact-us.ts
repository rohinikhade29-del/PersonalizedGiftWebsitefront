import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  imports: [CommonModule, FormsModule],
  selector: 'app-contact-us',
  styleUrl: './contact-us.css',
  templateUrl: './contact-us.html',
})
export class ContactUs {
  name: string = '';
  email: string = '';
  subject: string = 'General Enquiry';
  message: string = '';

  errorMessage: string = '';
  successMessage: string = '';

  sendMessage() {
    if (!this.name || !this.email || !this.subject || !this.message) {
      alert('Please fill all fields');
      return;
    }

    fetch('http://localhost:5000/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: this.name,
        email: this.email,
        subject: this.subject,
        message: this.message
      })
    })
      .then(res => res.json())
      .then(data => {
        alert('Thank you! Your message has been sent.');
        this.name = '';
        this.email = '';
        this.subject = '';
        this.message = '';
      })
      .catch(err => {
        alert('Failed to send. Is backend running?');
        console.log(err);
      });
  }
}