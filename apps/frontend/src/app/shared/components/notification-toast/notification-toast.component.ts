import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NotificationService } from '../../../core/services/notification.service';

@Component({
  selector: 'app-notification-toast',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div class="fixed bottom-4 right-4 z-50 flex flex-col gap-2 w-80">
      @for (n of notifications.notifications(); track n.id) {
        <div
          class="flex items-start gap-3 p-4 rounded-lg shadow-lg text-sm font-medium"
          [class]="toastClass(n.type)"
        >
          <span>{{ icon(n.type) }}</span>
          <p class="flex-1">{{ n.message }}</p>
          <button
            (click)="notifications.dismiss(n.id)"
            class="text-current opacity-60 hover:opacity-100 transition-opacity"
            aria-label="Dismiss notification"
          >✕</button>
        </div>
      }
    </div>
  `,
})
export class NotificationToastComponent {
  protected readonly notifications = inject(NotificationService);

  protected toastClass(type: 'success' | 'error' | 'info'): string {
    const map = {
      success: 'bg-green-600 text-white',
      error: 'bg-red-600 text-white',
      info: 'bg-blue-600 text-white',
    };
    return map[type];
  }

  protected icon(type: 'success' | 'error' | 'info'): string {
    const map = { success: '✅', error: '❌', info: 'ℹ️' };
    return map[type];
  }
}
