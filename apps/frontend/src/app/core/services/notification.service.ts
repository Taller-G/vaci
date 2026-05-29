import { Injectable, signal } from '@angular/core';

export interface Notification {
  id: string;
  type: 'success' | 'error' | 'info';
  message: string;
}

/**
 * Simple in-memory notification service backed by Angular signals.
 */
@Injectable({ providedIn: 'root' })
export class NotificationService {
  readonly notifications = signal<Notification[]>([]);

  success(message: string): void {
    this.push({ type: 'success', message });
  }

  error(message: string): void {
    this.push({ type: 'error', message });
  }

  info(message: string): void {
    this.push({ type: 'info', message });
  }

  dismiss(id: string): void {
    this.notifications.update((list) => list.filter((n) => n.id !== id));
  }

  private push(n: Omit<Notification, 'id'>): void {
    const id = Math.random().toString(36).slice(2);
    this.notifications.update((list) => [...list, { ...n, id }]);
    setTimeout(() => this.dismiss(id), 4000);
  }
}
