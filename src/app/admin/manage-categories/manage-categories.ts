
import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Category {
  id: number;
  name: string;
  description: string;
  image?: string;
}

@Component({
  selector: 'app-manage-categories',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './manage-categories.html',
  styleUrl: './manage-categories.css'
})
export class ManageCategories implements OnInit {

  categories: Category[] = [];
  categoryName = '';
  categoryDescription = '';
  editId: number | null = null;

  ngOnInit(): void {
    this.loadCategories();
  }

  loadCategories(): void {
    const saved = localStorage.getItem('categories');

    if (saved) {
      this.categories = JSON.parse(saved);
    } else {
      this.categories = [
        { id: 1, name: 'Birthday', description: 'Special birthday surprises', image: '/birthday.jpg' },
        { id: 2, name: 'Love', description: 'Romantic gifts for loved ones', image: '/love.jpg' },
        { id: 3, name: 'Wedding', description: 'Beautiful wedding gifts', image: '/we.jpg' },
        { id: 4, name: 'Anniversary', description: 'Celebrate special moments', image: '/annii.jpg' },
        { id: 5, name: 'Self-Care', description: 'Relaxation and pampering gifts', image: '/selfcare.jpg' },
        { id: 6, name: 'Personalized', description: 'Customized gifts', image: '/personal.jpg' },
      ];
      this.saveCategories();
    }
  }

  saveCategories(): void {
    localStorage.setItem('categories', JSON.stringify(this.categories));
  }

  addCategory(): void {
    const name = this.categoryName.trim();

    if (!name) {
      alert('Please enter category name.');
      return;
    }

    const duplicate = this.categories.some(
      c => c.name.toLowerCase() === name.toLowerCase() && c.id !== this.editId
    );

    if (duplicate) {
      alert('This category already exists.');
      return;
    }

    if (this.editId !== null) {
      const category = this.categories.find(c => c.id === this.editId);

      if (category) {
        category.name = name;
        category.description = this.categoryDescription.trim();
      }

      alert('Category updated successfully!');
    } else {
      this.categories.push({
        id: Date.now(),
        name,
        description: this.categoryDescription.trim()
      });

      alert('Category added successfully!');
    }

    this.saveCategories();
    this.resetForm();
  }

  editCategory(category: Category): void {
    this.editId = category.id;
    this.categoryName = category.name;
    this.categoryDescription = category.description;
  }

  deleteCategory(id: number): void {
    if (confirm('Are you sure you want to delete this category?')) {
      this.categories = this.categories.filter(c => c.id !== id);
      this.saveCategories();
    }
  }

  resetForm(): void {
    this.categoryName = '';
    this.categoryDescription = '';
    this.editId = null;
  }
}
