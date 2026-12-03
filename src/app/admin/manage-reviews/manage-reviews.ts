import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-manage-reviews',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-reviews.html',
  styleUrls: ['./manage-reviews.css']
})
export class ManageReviews implements OnInit {
  reviews: any[] = [];
  filtered: any[] = [];
  filterRating: number = 0;
  selected: any = null;

  ngOnInit() {
    this.reviews = [
      { id: 1, user: 'Priya Sharma', product: 'Custom Photo Mug', rating: 5, comment: 'Best gift ever! Quality is amazing, my best friend loved it ', date: '2026-11-14', status: 'Approved' },
      { id: 2, user: 'Rahul Verma', product: 'Name Necklace', rating: 4, comment: 'Very nice design, delivery was 1 day late but product is good.', date: '2026-11-15', status: 'Approved' },
      { id: 3, user: 'Aman Khan', product: 'Custom T-Shirt', rating: 2, comment: 'Print faded after 1 wash. Not happy.', date: '2026-11-15', status: 'Pending' },
      { id: 4, user: 'Ananya Iyer', product: 'Photo Frame', rating: 5, comment: 'Beautiful frame, perfect for our memories. Highly recommend!', date: '2026-11-16', status: 'Pending' },
      { id: 5, user: 'Sneha Patil', product: 'Birthday Hamper', rating: 5, comment: 'It is too good i love this combo and the quality is excellent!!!.', date: '2026-11-16', status: 'Pending' },
      { id: 5, user: 'Arjun Mehta', product: 'Custom Photo Cushion', rating: 3, comment: 'Good product,but delivery was a little late.', date: '2026-11-17', status: 'Pending' },
    ];
    this.applyFilter();
  }

  get avgRating() {
    if (this.reviews.length === 0) return 0;
    return (this.reviews.reduce((s, r) => s + r.rating, 0) / this.reviews.length).toFixed(1);
  }
  get totalReviews() { return this.reviews.length; }
  get pendingCount() { return this.reviews.filter(r => r.status === 'Pending').length; }
  get fiveStar() { return this.reviews.filter(r => r.rating === 5).length; }

  applyFilter() {
    this.filtered = this.filterRating === 0 ? this.reviews : this.reviews.filter(r => r.rating === this.filterRating);
  }

  setFilter(rating: number) { this.filterRating = rating; this.applyFilter(); }

  getStars(rating: number) { return '⭐'.repeat(rating) + '☆'.repeat(5 - rating); }

  approve(r: any) { r.status = 'Approved'; }
  hideReview(r: any) { r.status = 'Hidden'; }
  deleteReview(id: number) {
    if (confirm('Delete this review?')) {
      this.reviews = this.reviews.filter(r => r.id !== id);
      this.applyFilter();
    }
  }
  viewReview(r: any) { this.selected = r; }
  closeView() { this.selected = null; }
}