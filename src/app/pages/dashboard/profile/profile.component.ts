import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AuthService } from '../../../core/services/auth.service';
import { AccountService } from '../../../core/services/account.service';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-profile',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  template: `
    <div class="max-w-5xl mx-auto space-y-6">
      <div class="flex items-center justify-between mb-8">
        <h2 class="text-2xl font-bold text-gray-900">User Profile</h2>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        <!-- Personal Information Card -->
        <div class="lg:col-span-1 space-y-6">
          <div class="bg-white rounded-3xl shadow-sm border border-gray-100 p-8 text-center">
            <div class="h-24 w-24 mx-auto rounded-full bg-gradient-to-tr from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold shadow-xl text-3xl mb-4">
              {{ userInitials }}
            </div>
            <h3 class="text-xl font-bold text-gray-900">{{ userName }}</h3>
            <p class="text-sm font-medium text-gray-500 mb-6">{{ userEmail }}</p>
            
            <div class="inline-flex items-center px-4 py-1.5 rounded-full text-sm font-semibold bg-indigo-50 text-indigo-700">
              <lucide-icon name="shield-check" class="h-4 w-4 mr-2"></lucide-icon>
              {{ userRole }}
            </div>
          </div>

          <!-- Security Info -->
          <div class="bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
            <h4 class="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4 flex items-center">
              <lucide-icon name="lock" class="h-4 w-4 mr-2 text-gray-400"></lucide-icon>
              Security
            </h4>
            <div class="space-y-4">
              <div class="flex justify-between items-center text-sm border-b border-gray-50 pb-3">
                <span class="text-gray-500">2FA Status</span>
                <span class="font-medium text-gray-900">Disabled</span>
              </div>
              <div class="flex justify-between items-center text-sm border-b border-gray-50 pb-3">
                <span class="text-gray-500">Password</span>
                <span class="font-medium text-gray-900">••••••••</span>
              </div>
              <div class="flex justify-between items-center text-sm">
                <span class="text-gray-500">Email Verification</span>
                <span class="font-medium text-green-600 flex items-center">
                  <lucide-icon name="check-circle" class="h-4 w-4 mr-1"></lucide-icon> Verified
                </span>
              </div>
            </div>
          </div>
        </div>

        <!-- Banking Summary & Statistics -->
        <div class="lg:col-span-2 space-y-6">
          <div class="bg-white rounded-3xl shadow-sm border border-gray-100 p-8">
            <h3 class="text-lg font-bold text-gray-900 mb-6">Banking Summary</h3>
            
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              <div class="bg-gradient-to-br from-slate-50 to-gray-100 rounded-2xl p-6 border border-gray-200">
                <div class="flex items-center justify-between mb-4">
                  <span class="text-gray-500 text-sm font-medium">Total Balance</span>
                  <div class="bg-white p-2 rounded-xl shadow-sm">
                    <lucide-icon name="wallet" class="h-5 w-5 text-indigo-600"></lucide-icon>
                  </div>
                </div>
                <h4 class="text-3xl font-extrabold text-gray-900">{{ getTotalBalance() | currency }}</h4>
              </div>

              <div class="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl p-6 border border-indigo-100">
                <div class="flex items-center justify-between mb-4">
                  <span class="text-indigo-800 text-sm font-medium">Total Accounts</span>
                  <div class="bg-white p-2 rounded-xl shadow-sm">
                    <lucide-icon name="credit-card" class="h-5 w-5 text-indigo-600"></lucide-icon>
                  </div>
                </div>
                <h4 class="text-3xl font-extrabold text-indigo-900">{{ accounts().length }}</h4>
              </div>
            </div>

            <h4 class="text-sm font-bold text-gray-900 uppercase tracking-wider mb-4">Accounts Breakdown</h4>
            <div class="space-y-4">
              <div class="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100 transition-colors hover:bg-gray-100">
                <div class="flex items-center">
                  <div class="bg-blue-100 p-3 rounded-xl mr-4">
                    <lucide-icon name="piggy-bank" class="h-5 w-5 text-blue-600"></lucide-icon>
                  </div>
                  <div>
                    <h5 class="font-medium text-gray-900">Saving Accounts</h5>
                    <p class="text-sm text-gray-500">{{ getSavingAccountsCount() }} active</p>
                  </div>
                </div>
                <span class="font-bold text-gray-900">{{ getSavingAccountsBalance() | currency }}</span>
              </div>

              <div class="flex items-center justify-between p-4 bg-gray-50 rounded-2xl border border-gray-100 transition-colors hover:bg-gray-100">
                <div class="flex items-center">
                  <div class="bg-slate-200 p-3 rounded-xl mr-4">
                    <lucide-icon name="landmark" class="h-5 w-5 text-slate-700"></lucide-icon>
                  </div>
                  <div>
                    <h5 class="font-medium text-gray-900">Current Accounts</h5>
                    <p class="text-sm text-gray-500">{{ getCurrentAccountsCount() }} active</p>
                  </div>
                </div>
                <span class="font-bold text-gray-900">{{ getCurrentAccountsBalance() | currency }}</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  `
})
export class ProfileComponent implements OnInit {
  private authService = inject(AuthService);
  private accountService = inject(AccountService);

  accounts = this.accountService.accounts;

  ngOnInit() {
    if (this.accounts().length === 0) {
      this.accountService.loadAccounts().subscribe();
    }
  }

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

  get userRole() {
    return this.currentUser?.role || 'CUSTOMER';
  }

  get userInitials() {
    if (!this.currentUser) return 'U';
    const first = this.currentUser?.firstName?.charAt(0) || '';
    const last = this.currentUser?.lastName?.charAt(0) || '';
    return (first + last).toUpperCase() || 'U';
  }

  getTotalBalance(): number {
    return this.accounts().reduce((sum, acc) => sum + acc.balance, 0);
  }

  getSavingAccountsCount(): number {
    return this.accounts().filter(a => a.type === 'SAVING').length;
  }

  getSavingAccountsBalance(): number {
    return this.accounts().filter(a => a.type === 'SAVING').reduce((sum, acc) => sum + acc.balance, 0);
  }

  getCurrentAccountsCount(): number {
    return this.accounts().filter(a => a.type === 'CURRENT').length;
  }

  getCurrentAccountsBalance(): number {
    return this.accounts().filter(a => a.type === 'CURRENT').reduce((sum, acc) => sum + acc.balance, 0);
  }
}
