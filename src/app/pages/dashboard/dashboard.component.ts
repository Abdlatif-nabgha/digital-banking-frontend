import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AccountService } from '../../core/services/account.service';
import { LucideAngularModule } from 'lucide-angular';
import { ToastrService } from 'ngx-toastr';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule, LucideAngularModule],
  template: `
    <div class="space-y-6">
      
      <!-- Stats Row -->
      <div class="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        <!-- Total Balance -->
        <div class="bg-white overflow-hidden shadow-sm rounded-2xl border border-gray-100 transition-all hover:shadow-md">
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
        <div class="bg-white overflow-hidden shadow-sm rounded-2xl border border-gray-100 transition-all hover:shadow-md">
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
          <button (click)="showNewAccountModal.set(true)" class="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 transition-colors">
            <lucide-icon name="plus" class="h-4 w-4 mr-2"></lucide-icon>
            New Account
          </button>
        </div>

        <div *ngIf="isLoading()" class="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-2">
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
            <button (click)="showNewAccountModal.set(true)" type="button" class="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700">
              <lucide-icon name="plus" class="h-4 w-4 mr-2"></lucide-icon>
              New Account
            </button>
          </div>
        </div>

        <div *ngIf="!isLoading() && accounts().length > 0" class="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
          
          <a *ngFor="let account of accounts()" [routerLink]="['/dashboard/accounts', account.id]"
               class="relative bg-gradient-to-br rounded-3xl p-6 shadow-lg overflow-hidden text-white transition-all hover:-translate-y-1 hover:shadow-xl cursor-pointer"
               [ngClass]="account.type === 'SAVING' ? 'from-blue-600 to-indigo-800' : 'from-purple-600 to-indigo-900'">
            
            <div class="absolute top-0 right-0 -mr-8 -mt-8 w-32 h-32 rounded-full bg-white opacity-10 blur-xl"></div>
            <div class="absolute bottom-0 right-10 -mb-10 w-24 h-24 rounded-full bg-white opacity-10 blur-lg"></div>
            
            <div class="relative flex justify-between items-start z-10">
              <div>
                <p class="text-white/80 text-xs font-semibold tracking-wider uppercase mb-1">
                  {{ account.type === 'SAVING' ? 'Saving Account' : 'Current Account' }}
                </p>
                <h3 class="text-3xl font-extrabold tracking-tight mb-6">
                  {{ account.balance | currency:account.currency:'symbol':'1.2-2' }}
                </h3>
              </div>
              <div class="flex space-x-2">
                <button (click)="copyId($event, account.id)" class="bg-white/10 hover:bg-white/20 transition-colors p-2 rounded-xl backdrop-blur-md border border-white/10" title="Copy Account ID">
                  <lucide-icon name="copy" class="h-5 w-5 text-white"></lucide-icon>
                </button>
                <div class="bg-white/20 p-2 rounded-xl backdrop-blur-md border border-white/10">
                  <lucide-icon [name]="account.type === 'SAVING' ? 'piggy-bank' : 'credit-card'" class="h-5 w-5 text-white"></lucide-icon>
                </div>
              </div>
            </div>

            <div class="mt-2 pt-4 border-t border-white/20 flex items-center justify-between text-sm text-white/90 z-10 relative">
              <div class="flex flex-col">
                <span class="text-[10px] uppercase opacity-70 font-semibold tracking-wider">Status</span>
                <span class="font-medium flex items-center mt-0.5">
                  <span class="w-2 h-2 rounded-full mr-1.5 shadow-sm" [ngClass]="account.status === 'ACTIVATED' ? 'bg-green-400' : 'bg-red-400'"></span>
                  {{ account.status }}
                </span>
              </div>
              <div class="flex flex-col text-right">
                <span class="text-[10px] uppercase opacity-70 font-semibold tracking-wider">ID</span>
                <span class="font-mono mt-0.5 text-xs bg-black/10 px-1.5 py-0.5 rounded">{{ account.id | slice:0:13 }}...</span>
              </div>
            </div>
          </a>

        </div>
      </div>

    </div>

    <!-- New Account Modal -->
    <div *ngIf="showNewAccountModal()" class="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-0 bg-gray-800/75 backdrop-blur-sm" aria-labelledby="modal-title" role="dialog" aria-modal="true">
      
      <!-- Backdrop click handler -->
      <div class="fixed inset-0" aria-hidden="true" (click)="showNewAccountModal.set(false)"></div>

      <!-- Modal Panel -->
      <div class="relative bg-white rounded-2xl text-left overflow-hidden shadow-2xl transform transition-all sm:max-w-lg sm:w-full z-10 w-full">
        <div class="bg-white px-6 pt-6 pb-6">
            
            <div class="flex justify-between items-center mb-5">
              <h3 class="text-xl leading-6 font-bold text-gray-900" id="modal-title">
                Create New Account
              </h3>
              <button (click)="showNewAccountModal.set(false)" class="text-gray-400 hover:text-gray-500">
                <lucide-icon name="x" class="h-6 w-6"></lucide-icon>
              </button>
            </div>

            <!-- Tabs -->
            <div class="flex space-x-4 border-b border-gray-200 mb-6">
              <button (click)="accountType.set('saving')" [class.border-indigo-600]="accountType() === 'saving'" [class.text-indigo-600]="accountType() === 'saving'" class="py-2 border-b-2 font-medium text-sm transition-colors border-transparent text-gray-500">
                Saving Account
              </button>
              <button (click)="accountType.set('current')" [class.border-indigo-600]="accountType() === 'current'" [class.text-indigo-600]="accountType() === 'current'" class="py-2 border-b-2 font-medium text-sm transition-colors border-transparent text-gray-500">
                Current Account
              </button>
            </div>

            <form [formGroup]="accountForm" (ngSubmit)="createAccount()">
              <div class="space-y-4">
                <div>
                  <label class="block text-sm font-medium text-gray-700">Initial Balance</label>
                  <input type="number" formControlName="initialBalance" class="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                </div>

                <div *ngIf="accountType() === 'saving'">
                  <label class="block text-sm font-medium text-gray-700">Interest Rate (%)</label>
                  <input type="number" formControlName="interestRate" class="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                </div>

                <div *ngIf="accountType() === 'current'">
                  <label class="block text-sm font-medium text-gray-700">Overdraft Limit</label>
                  <input type="number" formControlName="overDraft" class="mt-1 block w-full border border-gray-300 rounded-lg shadow-sm py-2 px-3 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm">
                </div>
              </div>

              <div class="mt-8 flex justify-end">
                <button type="button" (click)="showNewAccountModal.set(false)" class="bg-white py-2 px-4 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none mr-3">
                  Cancel
                </button>
                <button type="submit" [disabled]="accountForm.invalid || isCreating()" class="inline-flex justify-center py-2 px-4 border border-transparent shadow-sm text-sm font-medium rounded-lg text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none disabled:opacity-50">
                  <lucide-icon *ngIf="isCreating()" name="loader-2" class="animate-spin h-4 w-4 mr-2"></lucide-icon>
                  Create Account
                </button>
              </div>
            </form>

          </div>
        </div>
    </div>
  `
})
export class DashboardComponent implements OnInit {
  private accountService = inject(AccountService);
  private fb = inject(FormBuilder);
  private toastr = inject(ToastrService);

  accounts = this.accountService.accounts;
  isLoading = this.accountService.isLoading;

  showNewAccountModal = signal(false);
  accountType = signal<'saving' | 'current'>('saving');
  isCreating = signal(false);

  accountForm = this.fb.group({
    initialBalance: [0, [Validators.required, Validators.min(0)]],
    interestRate: [5, [Validators.required, Validators.min(0)]],
    overDraft: [1000, [Validators.required, Validators.min(0)]]
  });

  ngOnInit() {
    this.accountService.loadAccounts().subscribe();
  }

  getTotalBalance(): number {
    return this.accounts().reduce((sum, acc) => sum + acc.balance, 0);
  }

  createAccount() {
    if (this.accountForm.invalid) return;
    this.isCreating.set(true);

    const vals = this.accountForm.value;
    let req$;

    if (this.accountType() === 'saving') {
      req$ = this.accountService.createSavingAccount({
        initialBalance: vals.initialBalance!,
        interestRate: vals.interestRate!
      });
    } else {
      req$ = this.accountService.createCurrentAccount({
        initialBalance: vals.initialBalance!,
        overDraft: vals.overDraft!
      });
    }

    req$.subscribe({
      next: () => {
        this.toastr.success('Account created successfully');
        this.showNewAccountModal.set(false);
        this.isCreating.set(false);
        this.accountForm.reset({ initialBalance: 0, interestRate: 5, overDraft: 1000 });
      },
      error: (err) => {
        this.toastr.error(err.error?.message || 'Failed to create account');
        this.isCreating.set(false);
      }
    });
  }

  copyId(event: Event, id: string) {
    event.stopPropagation();
    event.preventDefault();
    navigator.clipboard.writeText(id).then(() => {
      this.toastr.success('Account ID copied successfully');
    }).catch(() => {
      this.toastr.error('Failed to copy ID');
    });
  }
}
