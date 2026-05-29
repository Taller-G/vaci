import { Component, OnInit, inject, signal, Input } from '@angular/core';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { UserApiService } from '../../../../core/services/user-api.service';
import { NotificationService } from '../../../../core/services/notification.service';

@Component({
  selector: 'app-user-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <div class="max-w-lg mx-auto space-y-6">
      <!-- Header -->
      <div>
        <h1 class="text-2xl font-bold text-gray-900">
          {{ isEditMode() ? 'Edit User' : 'Create User' }}
        </h1>
        <p class="mt-1 text-sm text-gray-500">
          {{ isEditMode() ? 'Update the user details below.' : 'Fill in the details to create a new user.' }}
        </p>
      </div>

      <!-- Form -->
      <div class="card">
        <form [formGroup]="form" (ngSubmit)="submit()" class="space-y-5">
          <!-- Name -->
          <div>
            <label for="name" class="label">Full Name</label>
            <input
              id="name"
              type="text"
              formControlName="name"
              class="input"
              placeholder="Alice Smith"
            />
            @if (form.get('name')?.invalid && form.get('name')?.touched) {
              <p class="mt-1 text-xs text-red-600">
                Name must be between 2 and 100 characters.
              </p>
            }
          </div>

          <!-- Email -->
          <div>
            <label for="email" class="label">Email Address</label>
            <input
              id="email"
              type="email"
              formControlName="email"
              class="input"
              placeholder="alice@example.com"
            />
            @if (form.get('email')?.invalid && form.get('email')?.touched) {
              <p class="mt-1 text-xs text-red-600">
                Please enter a valid email address.
              </p>
            }
          </div>

          <!-- Actions -->
          <div class="flex items-center gap-3 pt-2">
            <button
              type="submit"
              class="btn-primary"
              [disabled]="form.invalid || submitting()"
            >
              {{ submitting() ? 'Saving…' : isEditMode() ? 'Save Changes' : 'Create User' }}
            </button>
            <button type="button" class="btn-secondary" (click)="cancel()">
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  `,
})
export class UserFormComponent implements OnInit {
  /** Route param injected via withComponentInputBinding */
  @Input() id?: string;

  private readonly api = inject(UserApiService);
  private readonly notif = inject(NotificationService);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);

  protected readonly submitting = signal(false);
  protected readonly isEditMode = signal(false);

  protected readonly form = this.fb.group({
    name: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
    email: ['', [Validators.required, Validators.email]],
  });

  ngOnInit(): void {
    if (this.id) {
      this.isEditMode.set(true);
      this.api.getById(this.id).subscribe({
        next: (user) => this.form.patchValue({ name: user.name, email: user.email }),
      });
    }
  }

  protected submit(): void {
    if (this.form.invalid) return;

    this.submitting.set(true);
    const { name, email } = this.form.getRawValue();

    const request$ = this.id
      ? this.api.update(this.id, { name: name ?? '', email: email ?? '' })
      : this.api.create({ name: name ?? '', email: email ?? '' });

    request$.subscribe({
      next: () => {
        this.notif.success(this.id ? 'User updated.' : 'User created.');
        void this.router.navigate(['/users']);
      },
      error: () => this.submitting.set(false),
    });
  }

  protected cancel(): void {
    void this.router.navigate(['/users']);
  }
}
