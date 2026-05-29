import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-not-found',
  standalone: true,
  imports: [RouterLink],
  template: `
    <div class="flex flex-col items-center justify-center min-h-[60vh] text-center gap-6">
      <span class="text-8xl">🔍</span>
      <h1 class="text-5xl font-bold text-gray-800">404</h1>
      <p class="text-gray-500 text-lg">Page not found</p>
      <a routerLink="/" class="btn-primary">Go Home</a>
    </div>
  `,
})
export class NotFoundComponent {}
