import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ProductService } from '../../services/product.service';
import { Product } from '../../models/product.model';

@Component({
  selector: 'app-product-list',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css']
})
export class ProductListComponent implements OnInit {
  products: Product[] = [];
  currentPage: number = 1;
  itemsPerPage: number = 8;
  totalPages: number = 1;
  searchTerm: string = '';
  selectedCategory: string = '';

  constructor(private productService: ProductService) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  loadProducts(): void {
    this.productService.getProducts().subscribe(
      products => {
        this.products = products;
        this.filterAndPaginate();
      },
      error => console.error('Error loading products:', error)
    );
  }

  getPaginatedProducts(): Product[] {
    const startIndex = (this.currentPage - 1) * this.itemsPerPage;
    const endIndex = startIndex + this.itemsPerPage;
    return this.filterAndPaginate().slice(startIndex, endIndex);
  }

filterAndPaginate(): Product[] {
  let filteredProducts = [...this.products];

  // Filter by search term (name)
  if (this.searchTerm) {
    filteredProducts = filteredProducts.filter(product =>
      product.name.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  // Filter by category
  if (this.selectedCategory) {
    filteredProducts = filteredProducts.filter(product =>
      product.categoryName === this.selectedCategory
    );
  }

  this.totalPages = Math.ceil(filteredProducts.length / this.itemsPerPage);
  if (this.currentPage > this.totalPages) this.currentPage = this.totalPages || 1;
  return filteredProducts;
}

  previousPage(): void {
    if (this.currentPage > 1) {
      this.currentPage--;
    }
  }
  
getUniqueCategories(): string[] {
  const categories = this.products
    .map(product => product.categoryName || 'Uncategorized')
    .filter(category => category !== 'Uncategorized'); // Optional: Exclude "Uncategorized" if desired
  return [...new Set(categories)]; // Returns unique categories
}

  nextPage(): void {
    if (this.currentPage < this.totalPages) {
      this.currentPage++;
    }
  }

  deleteProduct(id: number): void {
    if (id === undefined) {
      console.error('Product ID is undefined, cannot delete.');
      alert('Cannot delete product: ID is missing.');
      return;
    }

    if (confirm('Are you sure you want to delete this product?')) {
      this.productService.deleteProduct(id).subscribe(
        () => {
          this.products = this.products.filter(p => p.id !== id);
          this.filterAndPaginate();
          console.log(`Product with ID ${id} deleted successfully.`);
        },
        error => {
          console.error('Error deleting product:', error);
          console.error('Full error response:', JSON.stringify(error, null, 2));
          alert('Failed to delete product. Please try again or check the console for details.');
        }
      );
    }
  }

  onSearch(event: Event): void {
    this.searchTerm = (event.target as HTMLInputElement).value;
    this.currentPage = 1; // Reset to first page on search
    this.filterAndPaginate();
  }

  onCategoryChange(event: Event): void {
    this.selectedCategory = (event.target as HTMLSelectElement).value;
    this.currentPage = 1; // Reset to first page on category change
    this.filterAndPaginate();
  }
}