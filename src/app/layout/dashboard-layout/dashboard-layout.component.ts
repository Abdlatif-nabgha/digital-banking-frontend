import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { LucideAngularModule, LayoutDashboard, WalletCards, User, LogOut, Bell, Menu, X } from 'lucide-angular';

@Component({
  selector: 'app-dashboard-layout',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink, RouterLinkActive, LucideAngularModule],
  template: `
    <div class="h-screen flex overflow-hidden bg-gray-50">
      
      <!-- Sidebar -->
      <div class="hidden md:flex md:flex-shrink-0">
        <div class="flex flex-col w-64 bg-slate-900 text-white transition-all duration-300">
          <div class="flex flex-col h-0 flex-1">
            <div class="flex items-center h-16 flex-shrink-0 px-4 bg-slate-950 border-b border-slate-800">
              <span class="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">
                Digital Bank
              </span>
            </div>
            
            <div class="flex-1 flex flex-col overflow-y-auto">
              <div class="px-4 py-4">
                <div class="flex items-center">
                  <div class="h-10 w-10 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold shadow-md text-lg">
                    {{ userInitials }}
                  </div>
                  <div class="ml-3">
                    <p class="text-sm font-medium text-white">{{ userName }}</p>
                    <p class="text-xs font-medium text-slate-400 truncate">{{ userEmail }}</p>
                  </div>
                </div>
              </div>
              
              <nav class="flex-1 px-2 py-4 space-y-2">
                <a routerLink="/dashboard" routerLinkActive="bg-slate-800 text-white" [routerLinkActiveOptions]="{exact: true}"
                   class="text-slate-300 hover:bg-slate-800 hover:text-white group flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors">
                  <lucide-icon name="layout-dashboard" class="text-slate-400 group-hover:text-blue-400 flex-shrink-0 h-5 w-5 mr-3"></lucide-icon>
                  Overview
                </a>
                
                <a routerLink="/dashboard/accounts" routerLinkActive="bg-slate-800 text-white"
                   class="text-slate-300 hover:bg-slate-800 hover:text-white group flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors">
                  <lucide-icon name="wallet-cards" class="text-slate-400 group-hover:text-blue-400 flex-shrink-0 h-5 w-5 mr-3"></lucide-icon>
                  Accounts
                </a>
                
                <a routerLink="/dashboard/profile" routerLinkActive="bg-slate-800 text-white"
                   class="text-slate-300 hover:bg-slate-800 hover:text-white group flex items-center px-3 py-2.5 text-sm font-medium rounded-lg transition-colors">
                  <lucide-icon name="user" class="text-slate-400 group-hover:text-blue-400 flex-shrink-0 h-5 w-5 mr-3"></lucide-icon>
                  Profile
                </a>
              </nav>
            </div>
            
            <div class="flex-shrink-0 flex border-t border-slate-800 p-4">
              <button (click)="logout()" class="flex-shrink-0 w-full group block text-slate-300 hover:text-white transition-colors">
                <div class="flex items-center">
                  <lucide-icon name="log-out" class="inline-block h-5 w-5 text-slate-400 group-hover:text-red-400 mr-3"></lucide-icon>
                  <p class="text-sm font-medium group-hover:text-red-400">Logout</p>
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Main content -->
      <div class="flex flex-col w-0 flex-1 overflow-hidden">
        
        <!-- Mobile header -->
        <div class="md:hidden flex items-center justify-between bg-slate-900 border-b border-slate-800 px-4 py-2 sm:px-6">
          <span class="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-indigo-400">
            Digital Bank
          </span>
          <button (click)="mobileMenuOpen = !mobileMenuOpen" class="text-slate-300 hover:text-white focus:outline-none">
            <lucide-icon [name]="mobileMenuOpen ? 'x' : 'menu'" class="h-6 w-6"></lucide-icon>
          </button>
        </div>

        <!-- Mobile menu -->
        <div *ngIf="mobileMenuOpen" class="md:hidden bg-slate-900 text-white absolute w-full z-10 border-b border-slate-800">
          <div class="px-2 pt-2 pb-3 space-y-1 sm:px-3">
             <a routerLink="/dashboard" (click)="mobileMenuOpen = false" class="block px-3 py-2 rounded-md text-base font-medium text-white bg-slate-800">Overview</a>
             <a routerLink="/dashboard/accounts" (click)="mobileMenuOpen = false" class="block px-3 py-2 rounded-md text-base font-medium text-slate-300 hover:text-white hover:bg-slate-700">Accounts</a>
             <a (click)="logout()" class="block px-3 py-2 rounded-md text-base font-medium text-red-400 hover:text-red-300 hover:bg-slate-800">Logout</a>
          </div>
        </div>

        <main class="flex-1 relative z-0 overflow-y-auto focus:outline-none">
          <!-- Topbar -->
          <div class="bg-white shadow-sm border-b border-gray-200 px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center hidden md:flex">
             <h1 class="text-2xl font-semibold text-gray-900">Dashboard</h1>
             <div class="flex items-center space-x-4">
               <button class="p-2 rounded-full text-gray-400 hover:text-gray-500 hover:bg-gray-100 transition-colors relative">
                 <lucide-icon name="bell" class="h-6 w-6"></lucide-icon>
                 <span class="absolute top-1 right-1 h-2.5 w-2.5 bg-red-500 rounded-full border-2 border-white"></span>
               </button>
             </div>
          </div>
          
          <!-- Content -->
          <div class="p-4 sm:p-6 lg:p-8 w-full max-w-7xl mx-auto">
            <router-outlet></router-outlet>
          </div>
        </main>
      </div>
    </div>
  `
})
export class DashboardLayoutComponent {
  private authService = inject(AuthService);
  
  mobileMenuOpen = false;

  get currentUser() {
    return this.authService.currentUser();
  }

  get userName() {
    if (!this.currentUser) return 'User';
    return `${this.currentUser.firstName || ''} ${this.currentUser.lastName || ''}`.trim() || 'User';
  }

  get userEmail() {
    return this.currentUser?.email || '';
  }

  get userInitials() {
    if (!this.currentUser) return 'U';
    const first = this.currentUser?.firstName?.charAt(0) || '';
    const last = this.currentUser?.lastName?.charAt(0) || '';
    return (first + last).toUpperCase() || 'U';
  }

  logout() {
    this.authService.logout();
  }
}
