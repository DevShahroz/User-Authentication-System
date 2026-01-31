import { Component, effect } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
    selector: 'app-home',
    standalone: true,
    imports: [CommonModule, RouterModule],
    template: `
    <div class="min-h-screen bg-gray-900 text-white">
      <nav class="bg-gray-800 border-b border-gray-700 px-6 py-4 flex justify-between items-center">
        <h1 class="text-xl font-bold bg-gradient-to-r from-indigo-500 to-purple-500 bg-clip-text text-transparent">
          AuthSystem
        </h1>
        <div class="flex items-center space-x-4">
          <span class="text-gray-300" *ngIf="authService.currentUser()">
            Welcome, {{ authService.currentUser().name }}
          </span>
          <button (click)="logout()" class="px-4 py-2 text-sm font-medium text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors">
            Logout
          </button>
        </div>
      </nav>

      <main class="max-w-4xl mx-auto mt-12 px-6">
        <div class="bg-gray-800 rounded-2xl p-8 shadow-xl border border-gray-700">
          <h2 class="text-3xl font-bold mb-4">Dashboard</h2>
          <p class="text-gray-400 mb-6">
            You are successfully logged in to the system. This is your personal dashboard.
          </p>
          
          <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div class="p-6 bg-gray-700 rounded-xl border border-gray-600">
              <h3 class="text-lg font-semibold mb-2">Profile Info</h3>
              <p class="text-sm text-gray-300">Email: {{ authService.currentUser()?.email }}</p>
              <p class="text-sm text-gray-300">Name: {{ authService.currentUser()?.name }}</p>
            </div>
            <div class="p-6 bg-gray-700 rounded-xl border border-gray-600">
              <h3 class="text-lg font-semibold mb-2">Session Info</h3>
              <p class="text-sm text-gray-300 truncate">Token: {{ authService.token() }}</p>
            </div>
          </div>
        </div>
      </main>
    </div>
  `,
    styles: [`
    :host {
      display: block;
    }
  `]
})
export class HomeComponent {
    constructor(public authService: AuthService, private router: Router) {
        // Redirect to signin if not authenticated
        if (!this.authService.isAuthenticated()) {
            this.router.navigate(['/signin']);
        }
    }

    logout() {
        this.authService.signOut();
        this.router.navigate(['/signin']);
    }
}
