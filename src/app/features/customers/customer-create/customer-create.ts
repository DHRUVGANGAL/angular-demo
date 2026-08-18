import { Component, signal } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatIconModule } from '@angular/material/icon';

import { CustomerService } from '../../../core/services/customer.service';
import { ApiError } from '../../../core/models/api-error.model';

@Component({
  selector: 'app-customer-create',
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule, RouterLink, MatIconModule],
  templateUrl: './customer-create.html',
  styleUrl: './customer-create.css'
})
export class CustomerCreate {
  form: FormGroup;
  isLoading = signal(false);
  serverError = signal<string | null>(null);
  successMessage = signal<string | null>(null);

  constructor(
    private fb: FormBuilder,
    private customerService: CustomerService,
    private router: Router
  ) {
    this.form = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(1), Validators.maxLength(255)]],
      email: ['', [Validators.required, Validators.email]],
      phone_number: ['', [Validators.maxLength(15)]]
    });
  }

  get f(): { [key: string]: AbstractControl } {
    return this.form.controls;
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.isLoading.set(true);
    this.serverError.set(null);
    this.successMessage.set(null);

    const payload = {
      name: this.form.value.name,
      email: this.form.value.email,
      phone_number: this.form.value.phone_number || null
    };

    this.customerService.createCustomer(payload).subscribe({
      next: (res) => {
        this.isLoading.set(false);
        this.successMessage.set(`Customer "${payload.name}" created successfully!`);
        setTimeout(() => this.router.navigate(['/dashboard']), 1500);
      },
      error: (err: ApiError) => {
        this.isLoading.set(false);
        this.serverError.set(err.message);
      }
    });
  }
}
