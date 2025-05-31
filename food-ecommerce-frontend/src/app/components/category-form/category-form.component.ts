import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, ActivatedRoute, Router } from '@angular/router';
import { CategoryService } from '../../services/category.service';
import { Category } from '../../models/category.model';

@Component({
  selector: 'app-category-form',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './category-form.component.html',
  styleUrls: ['./category-form.component.css']
})
export class CategoryFormComponent implements OnInit {
  category: Category = {
    id: 0,
    name: '',
    description: '',
    products: []
  };
  isEditMode = false;
  errorMessage: string | null = null; // Add this to track errors

  constructor(
    private categoryService: CategoryService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.loadCategory(Number(id));
    }
  }

  loadCategory(id: number): void {
    this.categoryService.getCategory(id).subscribe(
      category => this.category = { ...category, description: category.description ?? '' },
      error => console.error('Error loading category:', error)
    );
  }

  onSubmit(): void {
    this.errorMessage = null; // Reset error message before submission

    // Create a new object with only the fields needed for the API
    const categoryPayload = {
      name: this.category.name,
      description: this.category.description
    };

    if (this.isEditMode) {
      // For updates, include the ID
      const updatePayload = { ...categoryPayload, id: this.category.id };
      this.categoryService.updateCategory(updatePayload).subscribe({
        next: () => this.router.navigate(['/categories']),
        error: (error) => {
          console.error('Error updating category:', error);
          this.errorMessage = 'Failed to update category. Please try again.';
        }
      });
    } else {
      // For create, include id as 0 to satisfy the Category interface
      const createPayload: Category = {
        id: 0,
        name: this.category.name,
        description: this.category.description
      };
      this.categoryService.createCategory(createPayload).subscribe({
        next: () => this.router.navigate(['/categories']),
        error: (error) => {
          console.error('Error creating category:', error);
          this.errorMessage = 'Failed to create category. Please try again.';
        }
      });
    }
  }
}