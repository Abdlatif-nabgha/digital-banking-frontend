import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AccountService } from '../../../core/services/account.service';
import { OperationService } from '../../../core/services/operation.service';
import { Account } from '../../../core/models/account.model';
import { AccountHistoryDTO, OperationResponseDTO } from '../../../core/models/operation.model';
import { ToastrService } from 'ngx-toastr';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-account-details',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, LucideAngularModule],
  template: `
    <div class="space-y-6" *ngIf="account()">
      
      <!-- Header -->
      <div class="flex items-center justify-between">
        <h2 class="text-2xl font-bold text-gray-900">Account Details</h2>
        <span class="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium" 
              [ngClass]="account()?.status === 'ACTIVATED' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'">
          {{ account()?.status }}
        </span>
      </div>

      <!-- Account Card & Operations Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <!-- Main Card -->
        <div class="lg:col-span-1 relative bg-gradient-to-br rounded-3xl p-8 shadow-xl overflow-hidden text-white transition-all"
             [ngClass]="account()?.type === 'SAVING' ? 'from-blue-600 to-indigo-800' : 'from-purple-600 to-indigo-900'">
          
          <div class="absolute top-0 right-0 -mr-8 -mt-8 w-40 h-40 rounded-full bg-white opacity-10 blur-2xl"></div>
          
          <div class="relative z-10">
            <p class="text-white/80 text-sm font-medium tracking-wider uppercase mb-2">
              {{ account()?.type === 'SAVING' ? 'Saving Account' : 'Current Account' }}
            </p>
            <h3 class="text-4xl font-extrabold tracking-tight mb-8">
              {{ account()?.balance | currency:account()?.currency:'symbol':'1.2-2' }}
            </h3>
            
            <div class="space-y-4">
              <div class="flex justify-between items-center text-sm border-b border-white/20 pb-2">
                <span class="text-white/70">Account ID</span>
                <div class="flex items-center space-x-2">
                  <span class="font-mono text-[10px] sm:text-xs bg-black/20 px-2 py-1 rounded">{{ account()?.id }}</span>
                  <button (click)="copyAccountId()" class="p-1.5 hover:bg-white/20 rounded-md transition-colors" title="Copy Full ID">
                    <lucide-icon name="copy" class="h-4 w-4"></lucide-icon>
                  </button>
                </div>
              </div>
              <div class="flex justify-between items-center text-sm border-b border-white/20 pb-2">
                <span class="text-white/70">Opened</span>
                <span>{{ account()?.createdAt | date:'mediumDate' }}</span>
              </div>
              <div class="flex justify-between items-center text-sm" *ngIf="account()?.type === 'SAVING'">
                <span class="text-white/70">Interest Rate</span>
                <span>{{ account()?.interestRate }}%</span>
              </div>
              <div class="flex justify-between items-center text-sm" *ngIf="account()?.type === 'CURRENT'">
                <span class="text-white/70">Overdraft Limit</span>
                <span>{{ account()?.overDraft | currency:account()?.currency }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Operations Forms -->
        <div class="lg:col-span-2 bg-white rounded-3xl shadow-sm border border-gray-100 p-6">
          <div class="flex space-x-4 mb-6 border-b border-gray-100 pb-4">
            <button (click)="activeTab = 'CREDIT'" [class.text-indigo-600]="activeTab === 'CREDIT'" [class.border-indigo-600]="activeTab === 'CREDIT'" class="pb-4 border-b-2 font-medium text-sm transition-colors border-transparent hover:text-indigo-600 text-gray-500">Credit</button>
            <button (click)="activeTab = 'DEBIT'" [class.text-indigo-600]="activeTab === 'DEBIT'" [class.border-indigo-600]="activeTab === 'DEBIT'" class="pb-4 border-b-2 font-medium text-sm transition-colors border-transparent hover:text-indigo-600 text-gray-500">Debit</button>
            <button (click)="activeTab = 'TRANSFER'" [class.text-indigo-600]="activeTab === 'TRANSFER'" [class.border-indigo-600]="activeTab === 'TRANSFER'" class="pb-4 border-b-2 font-medium text-sm transition-colors border-transparent hover:text-indigo-600 text-gray-500">Transfer</button>
          </div>

          <form [formGroup]="operationForm" (ngSubmit)="handleOperation()" class="space-y-5 max-w-md">
            
            <div *ngIf="activeTab === 'TRANSFER'" class="transition-all">
              <label class="block text-sm font-semibold text-gray-700 mb-1">Destination Account ID</label>
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <lucide-icon name="user" class="h-5 w-5 text-gray-400"></lucide-icon>
                </div>
                <input type="text" formControlName="destinationId" class="w-full rounded-xl border-gray-300 border p-3 pl-10 outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow bg-gray-50 focus:bg-white" placeholder="Paste account UUID here...">
              </div>
            </div>

            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-1">Amount</label>
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span class="text-gray-500 sm:text-lg font-medium">$</span>
                </div>
                <input type="number" formControlName="amount" class="w-full rounded-xl border-gray-300 border p-3 pl-8 outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow bg-gray-50 focus:bg-white text-lg font-medium" placeholder="0.00">
              </div>
            </div>

            <div>
              <label class="block text-sm font-semibold text-gray-700 mb-1">Description</label>
              <div class="relative">
                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <lucide-icon name="align-left" class="h-5 w-5 text-gray-400"></lucide-icon>
                </div>
                <input type="text" formControlName="description" class="w-full rounded-xl border-gray-300 border p-3 pl-10 outline-none focus:ring-2 focus:ring-indigo-500 transition-shadow bg-gray-50 focus:bg-white" placeholder="What is this for?">
              </div>
            </div>

            <button type="submit" [disabled]="operationForm.invalid || isOperating()"
                    class="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-xl shadow-md text-sm font-bold text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:opacity-50 transition-all hover:shadow-lg active:scale-[0.98]">
              <lucide-icon *ngIf="isOperating()" name="loader-2" class="animate-spin h-5 w-5 mr-2"></lucide-icon>
              <lucide-icon *ngIf="!isOperating() && activeTab === 'CREDIT'" name="arrow-down-to-line" class="h-5 w-5 mr-2"></lucide-icon>
              <lucide-icon *ngIf="!isOperating() && activeTab === 'DEBIT'" name="arrow-up-from-line" class="h-5 w-5 mr-2"></lucide-icon>
              <lucide-icon *ngIf="!isOperating() && activeTab === 'TRANSFER'" name="send" class="h-5 w-5 mr-2"></lucide-icon>
              {{ isOperating() ? 'Processing...' : 'Execute ' + activeTab }}
            </button>
          </form>

        </div>
      </div>

      <!-- History -->
      <div class="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden mt-8">
        <div class="px-6 py-5 border-b border-gray-100">
          <h3 class="text-lg leading-6 font-medium text-gray-900">Transaction History</h3>
        </div>
        
        <div *ngIf="isLoadingHistory()" class="p-6">
          <div class="animate-pulse space-y-4">
            <div class="h-10 bg-gray-100 rounded w-full" *ngFor="let i of [1,2,3,4,5]"></div>
          </div>
        </div>

        <div *ngIf="!isLoadingHistory() && (!history() || history()?.operations?.length === 0)" class="p-12 text-center">
          <lucide-icon name="file-text" class="h-12 w-12 mx-auto text-gray-300 mb-3"></lucide-icon>
          <p class="text-gray-500">No transactions found for this account.</p>
        </div>

        <div class="overflow-x-auto" *ngIf="!isLoadingHistory() && history()?.operations?.length">
          <table class="min-w-full divide-y divide-gray-200">
            <thead class="bg-gray-50">
              <tr>
                <th scope="col" class="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Date</th>
                <th scope="col" class="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Type</th>
                <th scope="col" class="px-6 py-4 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Description</th>
                <th scope="col" class="px-6 py-4 text-right text-xs font-semibold text-gray-500 uppercase tracking-wider">Amount</th>
              </tr>
            </thead>
            <tbody class="bg-white divide-y divide-gray-100">
              <tr *ngFor="let op of history()?.operations" class="hover:bg-gray-50 transition-colors group">
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  <div class="flex flex-col">
                    <span class="font-medium text-gray-900">{{ op.operationDate | date:'mediumDate' }}</span>
                    <span class="text-xs">{{ op.operationDate | date:'shortTime' }}</span>
                  </div>
                </td>
                <td class="px-6 py-4 whitespace-nowrap">
                  <span class="inline-flex items-center px-3 py-1 rounded-full text-xs font-bold shadow-sm"
                        [ngClass]="{
                          'bg-green-100 text-green-700': op.type === 'CREDIT',
                          'bg-red-100 text-red-700': op.type === 'DEBIT',
                          'bg-indigo-100 text-indigo-700': op.type === 'TRANSFER'
                        }">
                    <lucide-icon *ngIf="op.type === 'CREDIT'" name="arrow-down-left" class="h-3 w-3 mr-1"></lucide-icon>
                    <lucide-icon *ngIf="op.type === 'DEBIT'" name="arrow-up-right" class="h-3 w-3 mr-1"></lucide-icon>
                    <lucide-icon *ngIf="op.type === 'TRANSFER'" name="arrow-right-left" class="h-3 w-3 mr-1"></lucide-icon>
                    {{ op.type }}
                  </span>
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm text-gray-700 font-medium">
                  {{ op.description }}
                </td>
                <td class="px-6 py-4 whitespace-nowrap text-sm font-bold text-right"
                    [ngClass]="op.type === 'CREDIT' ? 'text-green-600' : (op.type === 'DEBIT' ? 'text-red-600' : 'text-indigo-600')">
                  {{ op.type === 'CREDIT' ? '+' : '-' }}{{ op.amount | currency }}
                </td>
              </tr>
            </tbody>
          </table>
          
          <!-- Pagination -->
          <div class="bg-white px-4 py-3 border-t border-gray-200 flex items-center justify-between sm:px-6">
            <div class="hidden sm:flex-1 sm:flex sm:items-center sm:justify-between">
              <div>
                <p class="text-sm text-gray-700">
                  Showing page <span class="font-medium">{{ (history()?.currentPage || 0) + 1 }}</span> of
                  <span class="font-medium">{{ history()?.totalPages || 1 }}</span>
                </p>
              </div>
              <div>
                <nav class="relative z-0 inline-flex rounded-md shadow-sm -space-x-px" aria-label="Pagination">
                  <button [disabled]="(history()?.currentPage || 0) === 0" (click)="loadHistory((history()?.currentPage || 0) - 1)" class="relative inline-flex items-center px-2 py-2 rounded-l-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50">
                    Previous
                  </button>
                  <button [disabled]="(history()?.currentPage || 0) >= ((history()?.totalPages || 1) - 1)" (click)="loadHistory((history()?.currentPage || 0) + 1)" class="relative inline-flex items-center px-2 py-2 rounded-r-md border border-gray-300 bg-white text-sm font-medium text-gray-500 hover:bg-gray-50 disabled:opacity-50">
                    Next
                  </button>
                </nav>
              </div>
            </div>
          </div>

        </div>
      </div>

    </div>
  `
})
export class AccountDetailsComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private accountService = inject(AccountService);
  private operationService = inject(OperationService);
  private fb = inject(FormBuilder);
  private toastr = inject(ToastrService);

  accountId: string = '';
  account = signal<Account | null>(null);
  history = signal<AccountHistoryDTO | null>(null);
  
  isLoadingHistory = signal(false);
  isOperating = signal(false);

  activeTab: 'CREDIT' | 'DEBIT' | 'TRANSFER' = 'CREDIT';

  operationForm = this.fb.group({
    amount: ['', [Validators.required, Validators.min(1)]],
    description: ['', Validators.required],
    destinationId: ['']
  });

  ngOnInit() {
    this.route.paramMap.subscribe(params => {
      this.accountId = params.get('id') || '';
      if (this.accountId) {
        this.loadAccountDetails();
        this.loadHistory(0);
      }
    });
  }

  loadAccountDetails() {
    // We get all accounts and find the one. If it's not loaded, load them.
    if (this.accountService.accounts().length === 0) {
      this.accountService.loadAccounts().subscribe((res: any) => {
        const found = res.data.find((a: Account) => a.id === this.accountId);
        if (found) this.account.set(found);
      });
    } else {
      const found = this.accountService.accounts().find((a: Account) => a.id === this.accountId);
      if (found) this.account.set(found);
    }
  }

  loadHistory(page: number) {
    this.isLoadingHistory.set(true);
    this.operationService.getAccountHistory(this.accountId, page, 5).subscribe({
      next: (res) => {
        this.history.set(res.data);
        this.isLoadingHistory.set(false);
      },
      error: () => {
        this.toastr.error('Failed to load transaction history');
        this.isLoadingHistory.set(false);
      }
    });
  }

  copyAccountId() {
    if (!this.accountId) return;
    navigator.clipboard.writeText(this.accountId).then(() => {
      this.toastr.success('Account ID copied successfully');
    }).catch(() => {
      this.toastr.error('Failed to copy ID');
    });
  }

  handleOperation() {
    if (this.operationForm.invalid) return;
    this.isOperating.set(true);

    const val = this.operationForm.value;
    let obs$;

    if (this.activeTab === 'CREDIT') {
      obs$ = this.operationService.credit({ accountId: this.accountId, amount: val.amount as any, description: val.description as string });
    } else if (this.activeTab === 'DEBIT') {
      obs$ = this.operationService.debit({ accountId: this.accountId, amount: val.amount as any, description: val.description as string });
    } else {
      obs$ = this.operationService.transfer({ sourceId: this.accountId, destinationId: val.destinationId as string, amount: val.amount as any, description: val.description as string });
    }

    obs$.subscribe({
      next: () => {
        this.toastr.success(`${this.activeTab} successful!`);
        this.operationForm.reset();
        this.isOperating.set(false);
        this.loadHistory(0);
        // Refresh account balance
        this.accountService.loadAccounts().subscribe(() => this.loadAccountDetails());
      },
      error: (err: any) => {
        this.toastr.error(err.error?.message || `Failed to perform ${this.activeTab}`);
        this.isOperating.set(false);
      }
    });
  }
}
