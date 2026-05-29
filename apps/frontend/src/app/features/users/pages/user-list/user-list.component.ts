import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { UserApiService } from '../../../../core/services/user-api.service';
import { NotificationService } from '../../../../core/services/notification.service';
import { User } from '../../../../core/models/user.model';

@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  template: `
    <div class="space-y-6">
      <!-- Header -->
      <div class="flex items-center justify-between">
        <div>
          <h1 class="text-2xl font-bold text-gray-900">Users</h1>
          <p class="mt-1 text-sm text-gray-500">Manage registered users</p>
        </div>
        <a routerLink="/users/new" class="btn-primary">
          + New User
        </a>
      </div>

      <!-- Loading -->
      @if (loading()) {
        <div class="card flex items-center justify-center py-12">
          <div class="w-8 h-8 border-4 border-primary-500 border-t-transparent rounded-full animate-spin"></div>
        </div>
      }

      <!-- Empty state -->
      @if (!loading() && users().length === 0) {
        <div class="card text-center py-12">
          <p class="text-4xl mb-3">👤</p>
          <p class="text-gray-500">No users yet.</p>
          <a routerLink="/users/new" class="btn-primary mt-4 inline-block">
            Create the first user
          </a>
        </div>
      }

      <!-- Table -->
      @if (!loading() && users().length > 0) {
        <div class="card overflow-hidden p-0">
          <table class="w-full text-sm">
            <thead class="bg-gray-50 border-b border-gray-200">
              <tr>
                <th class="text-left px-6 py-3 font-semibold text-gray-600">Name</th>
                <th class="text-left px-6 py-3 font-semibold text-gray-600">Email</th>
                <th class="text-left px-6 py-3 font-semibold text-gray-600">Created</th>
                <th class="text-right px-6 py-3 font-semibold text-gray-600">Actions</th>
              </tr>
            </thead>
            <tbody class="divide-y divide-gray-100">
              @for (user of users(); track user.id) {
                <tr class="hover:bg-gray-50 transition-colors">
                  <td class="px-6 py-4 font-medium text-gray-900">{{ user.name }}</td>
                  <td class="px-6 py-4 text-gray-600">{{ user.email }}</td>
                  <td class="px-6 py-4 text-gray-500">
                    {{ user.createdAt | date: 'mediumDate' }}
                  </td>
                  <td class="px-6 py-4 text-right space-x-2">
                    <a
                      [routerLink]="['/users', user.id, 'edit']"
                      class="btn-secondary text-xs py-1"
                    >Edit</a>
                    <button
                      (click)="confirmDelete(user)"
                      class="btn-danger text-xs py-1"
                    >Delete</button>
                  </td>
                </tr>
              }
            </tbody>
          </table>
        </div>
      }
    </div>
  `,
})
export class UserListComponent implements OnInit {
  private readonly api = inject(UserApiService);
  private readonly notif = inject(NotificationService);

  protected readonly users = signal<User[]>([]);
  protected readonly loading = signal(false);

  ngOnInit(): void {
    this.load();
  }

  private load(): void {
    this.loading.set(true);
    this.api.getAll().subscribe({
      next: (users) => {
        this.users.set(users);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }

  protected confirmDelete(user: User): void {
    if (!confirm(`Delete user "${user.name}"? This action cannot be undone.`)) return;

    this.api.delete(user.id).subscribe({
      next: () => {
        this.users.update((list) => list.filter((u) => u.id !== user.id));
        this.notif.success(`User "${user.name}" deleted.`);
      },
    });
  }
}
