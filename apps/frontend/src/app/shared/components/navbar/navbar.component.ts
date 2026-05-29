import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  template: `
    <header class="bg-white border-b border-gray-200 shadow-sm">
      <nav class="container mx-auto max-w-5xl px-4 h-16 flex items-center justify-between">
        <a routerLink="/" class="flex items-center gap-2 font-bold text-primary-700 text-lg">
          <span class="text-2xl">🚀</span>
          Migration test
        </a>
        <ul class="flex items-center gap-6 text-sm font-medium">
          <li>
            <a
              routerLink="/users"
              routerLinkActive="text-primary-600 font-semibold"
              class="text-gray-600 hover:text-primary-600 transition-colors"
            >
              Users
            </a>
          </li>
        </ul>
      </nav>
    </header>
  `,
})
export class NavbarComponent {}
