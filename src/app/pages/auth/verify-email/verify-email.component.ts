import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { LucideAngularModule } from 'lucide-angular';

@Component({
  selector: 'app-verify-email',
  standalone: true,
  imports: [CommonModule, LucideAngularModule],
  template: `
    <div class="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div class="sm:mx-auto sm:w-full sm:max-w-md">
        
        <div class="bg-white py-12 px-4 shadow-xl sm:rounded-xl sm:px-10 border border-gray-100 text-center">
          
          <ng-container *ngIf="status === 'loading'">
            <div class="flex justify-center mb-4">
              <lucide-icon name="loader-2" class="animate-spin h-12 w-12 text-indigo-600"></lucide-icon>
            </div>
            <h2 class="text-2xl font-bold text-gray-900 mb-2">Verifying your email...</h2>
            <p class="text-gray-500">Please wait while we verify your email address.</p>
          </ng-container>

          <ng-container *ngIf="status === 'success'">
            <div class="flex justify-center mb-4">
              <div class="rounded-full bg-green-100 p-3">
                <lucide-icon name="check-circle" class="h-12 w-12 text-green-600"></lucide-icon>
              </div>
            </div>
            <h2 class="text-2xl font-bold text-gray-900 mb-2">Email Verified Successfully!</h2>
            <p class="text-gray-500 mb-6">Your account is now active. Redirecting you to login...</p>
          </ng-container>

          <ng-container *ngIf="status === 'error'">
            <div class="flex justify-center mb-4">
              <div class="rounded-full bg-red-100 p-3">
                <lucide-icon name="x-circle" class="h-12 w-12 text-red-600"></lucide-icon>
              </div>
            </div>
            <h2 class="text-2xl font-bold text-gray-900 mb-2">Verification Failed</h2>
            <p class="text-gray-500 mb-6">The verification link is invalid or has expired.</p>
            <button (click)="goToLogin()" class="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 transition-colors">
              Return to Login
            </button>
          </ng-container>

        </div>
      </div>
    </div>
  `
})
export class VerifyEmailComponent implements OnInit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private authService = inject(AuthService);

  status: 'loading' | 'success' | 'error' = 'loading';

  ngOnInit() {
    const token = this.route.snapshot.queryParamMap.get('token');
    
    if (!token) {
      this.status = 'error';
      return;
    }

    this.authService.verifyEmail(token).subscribe({
      next: () => {
        this.status = 'success';
        setTimeout(() => this.goToLogin(), 3000);
      },
      error: () => {
        this.status = 'error';
      }
    });
  }

  goToLogin() {
    this.router.navigate(['/auth/login']);
  }
}
