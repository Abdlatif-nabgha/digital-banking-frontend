import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AccountService } from '../../core/services/account.service';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  template: `
    <div class="space-y-6">
      
      <!-- Stats Row -->
      <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <!-- Total Balance -->
        <div class="bg-white overflow-hidden shadow-sm rounded-xl border border-gray-100 transition-all hover:shadow-md">
          <div class="p-5">
            <div class="flex items-center">
              <div class="flex-shrink-0 bg-indigo-50 rounded-lg p-3">
                <lucide-icon name="wallet" class="h-6 w-6 text-indigo-600"></lucide-icon>
              </div>
              <div class="ml-5 w-0 flex-1">
                <dl>
                  <dt class="text-sm font-medium text-gray-500 truncate">Total Balance</dt>
                  <dd class="flex items-baseline">
                    <div class="text-2xl font-bold text-gray-900">{{ getTotalBalance() | currency }}</div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>

        <!-- Active Accounts -->
        <div class="bg-white overflow-hidden shadow-sm rounded-xl border border-gray-100 transition-all hover:shadow-md">
          <div class="p-5">
            <div class="flex items-center">
              <div class="flex-shrink-0 bg-green-50 rounded-lg p-3">
                <lucide-icon name="credit-card" class="h-6 w-6 text-green-600"></lucide-icon>
              </div>
              <div class="ml-5 w-0 flex-1">
                <dl>
                  <dt class="text-sm font-medium text-gray-500 truncate">Active Accounts</dt>
                  <dd class="flex items-baseline">
                    <div class="text-2xl font-bold text-gray-900">{{ accounts().length }}</div>
                  </dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>

      <!-- Accounts Section -->
      <div class="mt-8">
        <div class="flex items-center justify-between mb-6">
          <h2 class="text-lg leading-6 font-medium text-gray-900">Your Accounts</h2>
          <button class="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700 transition-colors">
            <lucide-icon name="plus" class="h-4 w-4 mr-2"></lucide-icon>
            New Account
          </button>
        </div>

        <div *ngIf="isLoading()" class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2">
          <!-- Skeleton Loader -->
          <div class="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 animate-pulse" *ngFor="let i of [1,2]">
            <div class="h-4 bg-gray-200 rounded w-1/4 mb-4"></div>
            <div class="h-8 bg-gray-200 rounded w-1/2 mb-6"></div>
            <div class="h-4 bg-gray-200 rounded w-3/4"></div>
          </div>
        </div>

        <div *ngIf="!isLoading() && accounts().length === 0" class="bg-white rounded-2xl p-12 text-center border border-dashed border-gray-300">
          <div class="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-gray-100">
            <lucide-icon name="wallet" class="h-6 w-6 text-gray-600"></lucide-icon>
          </div>
          <h3 class="mt-2 text-sm font-medium text-gray-900">No accounts</h3>
          <p class="mt-1 text-sm text-gray-500">Get started by creating a new bank account.</p>
          <div class="mt-6">
            <button type="button" class="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700">
              <lucide-icon name="plus" class="h-4 w-4 mr-2"></lucide-icon>
              New Account
            </button>
          </div>
        </div>

        <div *ngIf="!isLoading() && accounts().length > 0" class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2">
          
          <div *ngFor="let account of accounts()" 
               class="relative bg-gradient-to-br rounded-2xl p-6 shadow-lg overflow-hidden text-white transition-transform hover:-translate-y-1"
               [ngClass]="account.type === 'SavingAccount' ? 'from-blue-600 to-indigo-800' : 'from-slate-800 to-slate-900'">
            
            <!-- Card Decoration -->
            <div class="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full bg-white opacity-10"></div>
            <div class="absolute bottom-0 right-10 -mb-10 w-24 h-24 rounded-full bg-white opacity-10"></div>
            
            <div class="relative flex justify-between items-start">
              <div>
                <p class="text-white/80 text-sm font-medium tracking-wider uppercase mb-1">
                  {{ account.type === 'SavingAccount' ? 'Saving Account' : 'Current Account' }}
                </p>
                <h3 class="text-3xl font-bold tracking-tight mb-6">
                  {{ account.balance | currency:account.currency:'symbol':'1.2-2' }}
                </h3>
              </div>
              <div class="bg-white/20 p-2 rounded-lg backdrop-blur-sm">
                <lucide-icon [name]="account.type === 'SavingAccount' ? 'piggy-bank' : 'credit-card'" class="h-6 w-6 text-white"></lucide-icon>
              </div>
            </div>

            <div class="mt-4 flex items-center justify-between text-sm text-white/80">
              <div class="flex flex-col">
                <span class="text-xs uppercase opacity-70">Status</span>
                <span class="font-medium flex items-center mt-1">
                  <span class="w-2 h-2 rounded-full mr-2" [ngClass]="account.status === 'ACTIVATED' ? 'bg-green-400' : 'bg-red-400'"></span>
                  {{ account.status }}
                </span>
              </div>
              <div class="flex flex-col text-right">
                <span class="text-xs uppercase opacity-70">Opened</span>
                <span class="font-medium mt-1">{{ account.createdAt | date:'mediumDate' }}</span>
              </div>
            </div>
            
          </div>

        </div>
      </div>

    </div>
  `
})
export class DashboardComponent implements OnInit {
  private accountService = inject(AccountService);

  accounts = this.accountService.accounts;
  isLoading = this.accountService.isLoading;

  ngOnInit() {
    // Only load if not already loaded, or force load
    this.accountService.loadAccounts().subscribe();
  }

  getTotalBalance(): number {
    return this.accounts().reduce((sum, acc) => sum + acc.balance, 0);
  }
}
