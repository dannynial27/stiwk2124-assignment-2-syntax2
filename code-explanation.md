# Food E-commerce Frontend Technical Documentation

## 1. Architecture Overview
```
food-ecommerce-frontend/
├── src/
│   ├── app/
│   │   ├── components/          # Angular Components
│   │   │   ├── product-list/    # Product CRUD Operations UI
│   │   │   │   ├── product-list.component.ts    # Component Logic
│   │   │   │   ├── product-list.component.html  # Template
│   │   │   │   └── product-list.component.css   # Styles
│   │   │   ├── product-detail/  # Single Product View
│   │   │   │   ├── product-detail.component.ts  # Component Logic
│   │   │   │   ├── product-detail.component.html # Template
│   │   │   │   └── product-detail.component.css  # Styles
│   │   │   └── product-form/    # Product Creation/Update Form
│   │   │       ├── product-form.component.ts    # Component Logic
│   │   │       ├── product-form.component.html  # Template
│   │   │       └── product-form.component.css   # Styles
│   │   ├── services/           # Business Logic & API Integration
│   │   │   ├── product.service.ts    # Product CRUD Operations
│   │   │   └── category.service.ts   # Category Management
│   │   ├── models/             # TypeScript Interfaces
│   │   │   └── product.model.ts      # Data Structure Definitions
│   │   ├── app.component.ts    # Root Component
│   │   ├── app.module.ts       # Main Module
│   │   └── app-routing.module.ts # Route Configuration
│   ├── assets/                 # Static Resources
│   │   ├── images/            # Image Assets
│   │   └── styles/            # Global Styles
│   └── environments/          # Environment Configurations
        ├── environment.ts     # Development Environment
        └── environment.prod.ts # Production Environment
```

## 2. Data Models
```typescript
// src/app/models/product.model.ts
export interface Product {
    id: number;          // Primary Key - Auto-incremented
    name: string;        // Product Name - Required, Max 100 chars
    description: string; // Product Description - Required, Max 500 chars
    price: number;       // Product Price - Required, Min 0, 2 decimal places
    available: boolean;  // Inventory Status - Default true
    category: string;    // Product Category - Required, Foreign Key
    image?: string;      // Product Image URL - Optional, Max 255 chars
}

export interface Category {
    id: number;          // Primary Key - Auto-incremented
    name: string;        // Category Name - Required, Unique, Max 50 chars
    description: string; // Category Description - Required, Max 200 chars
}
```

## 3. Service Layer Implementation
```typescript
// src/app/services/product.service.ts
@Injectable({
  providedIn: 'root'  // Singleton service available application-wide
})
export class ProductService {
  // API Base URL - Configured per environment
  private apiUrl = 'http://localhost:8080/api/products';

  constructor(
    private http: HttpClient,  // Angular's HTTP client for API calls
    private errorHandler: ErrorHandler  // Global error handling
  ) {}

  // GET /api/products - Retrieve all products
  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(this.apiUrl)
      .pipe(
        catchError(this.handleError)  // Error handling
      );
  }

  // GET /api/products/{id} - Retrieve single product
  getProduct(id: number): Observable<Product> {
    return this.http.get<Product>(`${this.apiUrl}/${id}`)
      .pipe(
        catchError(this.handleError)
      );
  }

  // POST /api/products - Create new product
  createProduct(product: Product): Observable<Product> {
    return this.http.post<Product>(this.apiUrl, product)
      .pipe(
        catchError(this.handleError)
      );
  }

  // PUT /api/products/{id} - Update existing product
  updateProduct(id: number, product: Product): Observable<Product> {
    return this.http.put<Product>(`${this.apiUrl}/${id}`, product)
      .pipe(
        catchError(this.handleError)
      );
  }

  // DELETE /api/products/{id} - Remove product
  deleteProduct(id: number): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`)
      .pipe(
        catchError(this.handleError)
      );
  }

  // Error handling method
  private handleError(error: HttpErrorResponse) {
    let errorMessage = 'An error occurred';
    if (error.error instanceof ErrorEvent) {
      // Client-side error
      errorMessage = error.error.message;
    } else {
      // Server-side error
      errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
    }
    return throwError(() => new Error(errorMessage));
  }
}
```

## 4. Component Architecture

### 4.1 Product List Component
```typescript
@Component({
  selector: 'app-product-list',  // Custom HTML element
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.css'],
  changeDetection: ChangeDetectionStrategy.OnPush  // Performance optimization
})
export class ProductListComponent implements OnInit, OnDestroy {
  // Component state
  products: Product[] = [];
  loading = false;
  error: string | null = null;
  private destroy$ = new Subject<void>();  // Cleanup subscription

  constructor(
    private productService: ProductService,
    private changeDetector: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.loadProducts();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  // Load products with loading state
  loadProducts(): void {
    this.loading = true;
    this.error = null;
    
    this.productService.getProducts()
      .pipe(
        takeUntil(this.destroy$),  // Auto-unsubscribe
        finalize(() => {
          this.loading = false;
          this.changeDetector.markForCheck();
        })
      )
      .subscribe({
        next: (products) => {
          this.products = products;
          this.changeDetector.markForCheck();
        },
        error: (error) => {
          this.error = error.message;
          this.changeDetector.markForCheck();
        }
      });
  }

  // Delete product with confirmation
  deleteProduct(id: number): void {
    if (confirm('Are you sure you want to delete this product?')) {
      this.productService.deleteProduct(id)
        .pipe(takeUntil(this.destroy$))
        .subscribe({
          next: () => this.loadProducts(),
          error: (error) => {
            this.error = error.message;
            this.changeDetector.markForCheck();
          }
        });
    }
  }
}
```

### 4.2 Product Form Component
```typescript
@Component({
  selector: 'app-product-form',
  templateUrl: './product-form.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class ProductFormComponent implements OnInit, OnDestroy {
  // Form state
  productForm: FormGroup;
  isEditMode = false;
  productId: number | null = null;
  loading = false;
  error: string | null = null;
  private destroy$ = new Subject<void>();

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private router: Router,
    private route: ActivatedRoute,
    private changeDetector: ChangeDetectorRef
  ) {
    // Form initialization with validation
    this.productForm = this.fb.group({
      name: ['', [
        Validators.required,
        Validators.maxLength(100)
      ]],
      description: ['', [
        Validators.required,
        Validators.maxLength(500)
      ]],
      price: [0, [
        Validators.required,
        Validators.min(0),
        Validators.pattern(/^\d+(\.\d{1,2})?$/)
      ]],
      category: ['', Validators.required],
      available: [true],
      image: ['', [
        Validators.maxLength(255),
        Validators.pattern(/^https?:\/\/.+/)  // URL validation
      ]]
    });
  }

  ngOnInit(): void {
    // Check if in edit mode
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEditMode = true;
      this.productId = +id;
      this.loadProduct(this.productId);
    }
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  // Load product data
  loadProduct(id: number): void {
    this.loading = true;
    this.error = null;

    this.productService.getProduct(id)
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => {
          this.loading = false;
          this.changeDetector.markForCheck();
        })
      )
      .subscribe({
        next: (product) => {
          this.productForm.patchValue(product);
          this.changeDetector.markForCheck();
        },
        error: (error) => {
          this.error = error.message;
          this.changeDetector.markForCheck();
        }
      });
  }

  // Form submission
  onSubmit(): void {
    if (this.productForm.valid) {
      this.loading = true;
      this.error = null;

      const product = this.productForm.value;
      const operation = this.isEditMode && this.productId
        ? this.productService.updateProduct(this.productId, product)
        : this.productService.createProduct(product);

      operation
        .pipe(
          takeUntil(this.destroy$),
          finalize(() => {
            this.loading = false;
            this.changeDetector.markForCheck();
          })
        )
        .subscribe({
          next: () => this.router.navigate(['/products']),
          error: (error) => {
            this.error = error.message;
            this.changeDetector.markForCheck();
          }
        });
    } else {
      this.markFormGroupTouched(this.productForm);
    }
  }

  // Helper method to mark all form controls as touched
  private markFormGroupTouched(formGroup: FormGroup) {
    Object.values(formGroup.controls).forEach(control => {
      control.markAsTouched();
      if (control instanceof FormGroup) {
        this.markFormGroupTouched(control);
      }
    });
  }
}
```

## 5. Routing Configuration
```typescript
// src/app/app-routing.module.ts
const routes: Routes = [
  { 
    path: '', 
    redirectTo: '/products', 
    pathMatch: 'full' 
  },
  { 
    path: 'products', 
    component: ProductListComponent,
    data: { title: 'Products List' }
  },
  { 
    path: 'products/new', 
    component: ProductFormComponent,
    data: { title: 'New Product' }
  },
  { 
    path: 'products/:id/edit', 
    component: ProductFormComponent,
    data: { title: 'Edit Product' }
  },
  { 
    path: 'products/:id', 
    component: ProductDetailComponent,
    data: { title: 'Product Details' }
  },
  { 
    path: '**', 
    component: NotFoundComponent,
    data: { title: 'Page Not Found' }
  }
];

@NgModule({
  imports: [
    RouterModule.forRoot(routes, {
      enableTracing: false,  // Enable for debugging
      scrollPositionRestoration: 'enabled',
      paramsInheritanceStrategy: 'always'
    })
  ],
  exports: [RouterModule]
})
export class AppRoutingModule { }
```

## 6. Technical Specifications

### 6.1 API Integration
- RESTful API endpoints for CRUD operations
- HTTP client for API communication
- Observable-based response handling
- Type-safe API calls
- Error handling with custom error messages
- Request/Response interceptors
- HTTP caching strategies
- Retry logic for failed requests

### 6.2 State Management
- Component-level state management
- Reactive form handling with validation
- Route parameter management
- Loading state tracking
- Error state management
- Form dirty/touched state tracking
- Change detection optimization

### 6.3 Data Flow
1. User interaction triggers component methods
2. Component methods call service methods
3. Service methods make HTTP requests
4. Responses are handled through Observables
5. UI updates based on response data
6. Error handling at each step
7. Loading states managed
8. Change detection triggered

### 6.4 Error Handling
- HTTP error handling in service layer
- Form validation in component layer
- User feedback through UI components
- Global error handling
- Custom error messages
- Error logging
- Error recovery strategies
- User-friendly error displays

### 6.5 Performance Considerations
- Lazy loading of components
- Efficient data fetching
- Optimized template rendering
- Proper memory management through subscription handling
- Change detection strategies
- Form validation optimization
- Image lazy loading
- Route preloading
- Service worker integration
- Caching strategies

### 6.6 Security Measures
- Input sanitization
- XSS prevention
- CSRF protection
- Content Security Policy
- Secure HTTP headers
- Authentication handling
- Authorization checks
- Data encryption
- Secure cookie handling

### 6.7 Testing Strategy
- Unit tests for components
- Integration tests for services
- E2E tests for critical paths
- Test coverage requirements
- Mock service implementations
- Test data factories
- Automated testing pipeline
- Performance testing
- Security testing

## 7. Function Documentation

### 7.1 Service Layer Functions

#### ProductService Functions
```typescript
// GET all products
getProducts(): Observable<Product[]> {
  return this.http.get<Product[]>(this.apiUrl)
    .pipe(
      catchError(this.handleError)
    );
}
// Purpose: Fetches all products from the API
// Returns: Observable of Product array
// Error Handling: Uses catchError operator
// Usage: Called when displaying product list

// GET single product
getProduct(id: number): Observable<Product> {
  return this.http.get<Product>(`${this.apiUrl}/${id}`)
    .pipe(
      catchError(this.handleError)
    );
}
// Purpose: Fetches a specific product by ID
// Parameters: id - Product identifier
// Returns: Observable of single Product
// Usage: Called when viewing/editing a product

// CREATE new product
createProduct(product: Product): Observable<Product> {
  return this.http.post<Product>(this.apiUrl, product)
    .pipe(
      catchError(this.handleError)
    );
}
// Purpose: Creates a new product
// Parameters: product - Product object to create
// Returns: Observable of created Product
// HTTP Method: POST
// Usage: Called when adding new product

// UPDATE existing product
updateProduct(id: number, product: Product): Observable<Product> {
  return this.http.put<Product>(`${this.apiUrl}/${id}`, product)
    .pipe(
      catchError(this.handleError)
    );
}
// Purpose: Updates an existing product
// Parameters: 
//   - id: Product identifier
//   - product: Updated product data
// Returns: Observable of updated Product
// HTTP Method: PUT
// Usage: Called when editing a product

// DELETE product
deleteProduct(id: number): Observable<void> {
  return this.http.delete<void>(`${this.apiUrl}/${id}`)
    .pipe(
      catchError(this.handleError)
    );
}
// Purpose: Removes a product
// Parameters: id - Product identifier
// Returns: Observable of void
// HTTP Method: DELETE
// Usage: Called when removing a product

// Error Handler
private handleError(error: HttpErrorResponse) {
  let errorMessage = 'An error occurred';
  if (error.error instanceof ErrorEvent) {
    errorMessage = error.error.message;
  } else {
    errorMessage = `Error Code: ${error.status}\nMessage: ${error.message}`;
  }
  return throwError(() => new Error(errorMessage));
}
// Purpose: Centralized error handling
// Parameters: error - HTTP error response
// Returns: Observable that emits error
// Handles: Both client and server-side errors
```

### 7.2 Component Functions

#### ProductListComponent Functions
```typescript
// Component Initialization
ngOnInit(): void {
  this.loadProducts();
}
// Purpose: Lifecycle hook for initialization
// Calls: loadProducts() to fetch initial data
// Usage: Called when component is created

// Component Cleanup
ngOnDestroy(): void {
  this.destroy$.next();
  this.destroy$.complete();
}
// Purpose: Lifecycle hook for cleanup
// Prevents: Memory leaks
// Usage: Called when component is destroyed

// Load Products
loadProducts(): void {
  this.loading = true;
  this.error = null;
  
  this.productService.getProducts()
    .pipe(
      takeUntil(this.destroy$),
      finalize(() => {
        this.loading = false;
        this.changeDetector.markForCheck();
      })
    )
    .subscribe({
      next: (products) => {
        this.products = products;
        this.changeDetector.markForCheck();
      },
      error: (error) => {
        this.error = error.message;
        this.changeDetector.markForCheck();
      }
    });
}
// Purpose: Fetches and displays products
// State Management: 
//   - Sets loading state
//   - Clears error state
//   - Updates products array
// Error Handling: Catches and displays errors
// Performance: Uses change detection strategy
// Usage: Called on init and after operations

// Delete Product
deleteProduct(id: number): void {
  if (confirm('Are you sure you want to delete this product?')) {
    this.productService.deleteProduct(id)
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: () => this.loadProducts(),
        error: (error) => {
          this.error = error.message;
          this.changeDetector.markForCheck();
        }
      });
  }
}
// Purpose: Removes a product
// Parameters: id - Product identifier
// Confirmation: User confirmation required
// State Update: Reloads product list after deletion
// Error Handling: Displays error if deletion fails
// Usage: Called when user confirms deletion
```

#### ProductFormComponent Functions
```typescript
// Component Initialization
ngOnInit(): void {
  const id = this.route.snapshot.paramMap.get('id');
  if (id) {
    this.isEditMode = true;
    this.productId = +id;
    this.loadProduct(this.productId);
  }
}
// Purpose: Lifecycle hook for initialization
// Mode Detection: Checks if in edit mode
// Product Loading: Loads product if editing
// Usage: Called when component is created

// Component Cleanup
ngOnDestroy(): void {
  this.destroy$.next();
  this.destroy$.complete();
}
// Purpose: Lifecycle hook for cleanup
// Prevents: Memory leaks
// Usage: Called when component is destroyed

// Load Product
loadProduct(id: number): void {
  this.loading = true;
  this.error = null;

  this.productService.getProduct(id)
    .pipe(
      takeUntil(this.destroy$),
      finalize(() => {
        this.loading = false;
        this.changeDetector.markForCheck();
      })
    )
    .subscribe({
      next: (product) => {
        this.productForm.patchValue(product);
        this.changeDetector.markForCheck();
      },
      error: (error) => {
        this.error = error.message;
        this.changeDetector.markForCheck();
      }
    });
}
// Purpose: Loads product data for editing
// Parameters: id - Product identifier
// State Management:
//   - Sets loading state
//   - Clears error state
//   - Updates form values
// Error Handling: Displays error if loading fails
// Usage: Called when editing existing product

// Form Submission
onSubmit(): void {
  if (this.productForm.valid) {
    this.loading = true;
    this.error = null;

    const product = this.productForm.value;
    const operation = this.isEditMode && this.productId
      ? this.productService.updateProduct(this.productId, product)
      : this.productService.createProduct(product);

    operation
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => {
          this.loading = false;
          this.changeDetector.markForCheck();
        })
      )
      .subscribe({
        next: () => this.router.navigate(['/products']),
        error: (error) => {
          this.error = error.message;
          this.changeDetector.markForCheck();
        }
      });
  } else {
    this.markFormGroupTouched(this.productForm);
  }
}
// Purpose: Handles form submission
// Validation: Checks form validity
// Operation: Creates or updates product
// Navigation: Redirects after success
// Error Handling: Displays error if operation fails
// Usage: Called when form is submitted

// Form Validation Helper
private markFormGroupTouched(formGroup: FormGroup) {
  Object.values(formGroup.controls).forEach(control => {
    control.markAsTouched();
    if (control instanceof FormGroup) {
      this.markFormGroupTouched(control);
    }
  });
}
// Purpose: Marks all form controls as touched
// Parameters: formGroup - Form to validate
// Recursion: Handles nested form groups
// Usage: Called when invalid form is submitted 