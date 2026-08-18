import { Component, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

import { ProductService } from '../../../core/services/product.service';
import { ApiError } from '../../../core/models/api-error.model';

@Component({
  selector: 'app-product-create',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterLink, MatIconModule],
  templateUrl: './product-create.html',
  styleUrl: './product-create.css'
})
export class ProductCreate {
  form: FormGroup;
  selectedFile: File | null = null;
  isLoading = signal(false);
  serverError = signal<string | null>(null);
  successMessage = signal<string | null>(null);

  constructor(
    private fb: FormBuilder,
    private productService: ProductService,
    private router: Router
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(1), Validators.maxLength(255)]],
      description: ['', [Validators.maxLength(5000)]],
      price: [null, [Validators.required, Validators.min(0.01)]],
      stock: [0, [Validators.min(0)]]
    });
  }

  get f(): { [key: string]: AbstractControl } {
    return this.form.controls;
  }

  onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      this.selectedFile = input.files[0];
    } else {
      this.selectedFile = null;
    }
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);
    this.serverError.set(null);
    this.successMessage.set(null);

    const formValue = this.form.value;
    const formData = new FormData();
    formData.append('name', formValue.name);
    formData.append('description', formValue.description || '');
    formData.append('price', String(formValue.price));
    formData.append('stock', String(formValue.stock !== null && formValue.stock !== undefined ? formValue.stock : 0));
    if (this.selectedFile) {
      formData.append('image', this.selectedFile, this.selectedFile.name);
    }

    this.productService.createProduct(formData).subscribe({
      next: (res) => {
        this.isLoading.set(false);
        this.successMessage.set(`Product "${formValue.name}" created successfully!`);
        setTimeout(() => this.router.navigate(['/dashboard']), 1500);
      },
      error: (err: ApiError) => {
        this.isLoading.set(false);
        this.serverError.set(err.message);
      }
    });
  }
}
