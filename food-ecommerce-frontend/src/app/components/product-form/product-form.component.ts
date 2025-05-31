import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ProductService } from '../../services/product.service';
import { CategoryService } from '../../services/category.service';
import { Product, Category } from '../../models/product.model';
import { FormsModule } from '@angular/forms'; // Import FormsModule

@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule]
})
export class ProductFormComponent implements OnInit {
  productForm: FormGroup;
  isEditMode = false;
  productId: number | null = null;
  categories: Category[] = [];

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private categoryService: CategoryService,
    private router: Router,
    private route: ActivatedRoute
  ) {
    this.productForm = this.fb.group({
      name: ['', [Validators.required]],
      description: ['', [Validators.required]],
      price: [0, [Validators.required, Validators.min(0)]],
      stockQuantity: [0, [Validators.required, Validators.min(0)]], // Replace available
      category: ['', Validators.required],
      imageUrl: ['']
    });

    this.productForm.valueChanges.subscribe(value => {
      console.log('Form values changed:', value);
      console.log('Form valid:', this.productForm.valid);
      console.log('Form errors:', this.productForm.errors);
      Object.keys(this.productForm.controls).forEach(key => {
        const control = this.productForm.get(key);
        console.log(`${key} valid:`, control?.valid);
        console.log(`${key} errors:`, control?.errors);
      });
    });
  }

  ngOnInit(): void {
    console.log('Component initialized');

    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.productId = +id;
    }

    // Load categories first, then load product if in edit mode
    this.loadCategories();

    // Load product after categories are loaded
    this.categoryService.getCategories().subscribe({
      next: (categories) => {
        this.categories = categories;
        if (this.isEditMode && this.productId) {
          this.loadProduct(this.productId);
        }
      },
      error: (error) => console.error('Error loading categories:', error)
    });
  }

  loadCategories(): void {
    console.log('Loading categories');
    this.categoryService.getCategories()
      .subscribe({
        next: (categories) => {
          console.log('Categories loaded:', categories);
          this.categories = categories;
          // Remove this redundant call since it's already handled in ngOnInit
          // if (this.isEditMode && this.productId) {
          //   this.loadProduct(this.productId);
          // }
        },
        error: (error) => console.error('Error loading categories:', error)
      });
  }

  loadProduct(id: number): void {
    console.log('Loading product:', id);
    this.productService.getProduct(id)
      .subscribe({
        next: (product) => {
          console.log('Product loaded:', product);

          // Find category by name instead of id
          const category = this.categories.find(c => c.name === product.categoryName);

          this.productForm.patchValue({
            name: product.name,
            description: product.description,
            price: product.price,
            stockQuantity: product.stockQuantity,
            category: product.categoryName, // Use categoryName directly
            imageUrl: product.imageUrl
          });

          console.log('Form after patch:', this.productForm.value);
          console.log('Form valid after patch:', this.productForm.valid);

          // Mark all fields as touched to show validation states
          Object.keys(this.productForm.controls).forEach(key => {
            const control = this.productForm.get(key);
            control?.markAsTouched();
          });
        },
        error: (error) => console.error('Error loading product:', error)
      });
  }

  onSubmit(): void {
    console.log('Form submitted');
    console.log('Form valid:', this.productForm.valid);
    console.log('Form values:', this.productForm.value);
    console.log('Form errors:', this.productForm.errors);

    Object.keys(this.productForm.controls).forEach(key => {
      const control = this.productForm.get(key);
      console.log(`${key} valid:`, control?.valid);
      console.log(`${key} errors:`, control?.errors);
      console.log(`${key} value:`, control?.value);
    });

    if (this.productForm.valid) {
      const categoryName = this.productForm.get('category')?.value;
      const category = this.categories.find(c => c.name === categoryName);

      if (!category) {
        console.error('Selected category not found in categories list');
        return;
      }

      const product: Product = {
        name: this.productForm.get('name')?.value,
        description: this.productForm.get('description')?.value,
        price: this.productForm.get('price')?.value,
        stockQuantity: this.productForm.get('stockQuantity')?.value,
        imageUrl: this.productForm.get('imageUrl')?.value,
        category: category
      };

      console.log('Submitting product:', product);

      if (this.isEditMode && this.productId) {
        this.productService.updateProduct(this.productId, product)
          .subscribe({
            next: () => {
              console.log('Product updated successfully');
              this.router.navigate(['/products']);
            },
            error: (error) => {
              console.error('Error updating product:', error);
            }
          });
      } else {
        this.productService.createProduct(product)
          .subscribe({
            next: () => {
              console.log('Product created successfully');
              this.router.navigate(['/products']);
            },
            error: (error) => {
              console.error('Error creating product:', error);
            }
          });
      }
    } else {
      Object.keys(this.productForm.controls).forEach(key => {
        const control = this.productForm.get(key);
        if (control?.invalid) {
          console.log(`${key} is invalid:`, control.errors);
        }
      });
    }
  }
}
