import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { LucideAngularModule, Mail, Lock, Loader2 } from 'lucide-angular';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, LucideAngularModule],
  template: `
    <div class="min-h-screen bg-gray-50 flex flex-col justify-center py-12 sm:px-6 lg:px-8">
      <div class="sm:mx-auto sm:w-full sm:max-w-md">
        <h2 class="mt-6 text-center text-3xl font-extrabold text-gray-900 tracking-tight">
          Create an account
        </h2>
        <p class="mt-2 text-center text-sm text-gray-600">
          Join us and manage your finances easily
        </p>
      </div>

      <div class="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div class="bg-white py-8 px-4 shadow-xl sm:rounded-xl sm:px-10 border border-gray-100">
          <form [formGroup]="registerForm" (ngSubmit)="onSubmit()" class="space-y-6">
            <div class="grid grid-cols-2 gap-4">
              <div>
                <label for="firstName" class="block text-sm font-medium text-gray-700">First Name</label>
                <div class="mt-1">
                  <input id="firstName" type="text" formControlName="firstName"
                    class="focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-lg p-2.5 border outline-none transition-colors"
                    [ngClass]="{'border-red-300 focus:ring-red-500 focus:border-red-500': submitted && f['firstName'].errors}">
                </div>
              </div>
              <div>
                <label for="lastName" class="block text-sm font-medium text-gray-700">Last Name</label>
                <div class="mt-1">
                  <input id="lastName" type="text" formControlName="lastName"
                    class="focus:ring-indigo-500 focus:border-indigo-500 block w-full sm:text-sm border-gray-300 rounded-lg p-2.5 border outline-none transition-colors"
                    [ngClass]="{'border-red-300 focus:ring-red-500 focus:border-red-500': submitted && f['lastName'].errors}">
                </div>
              </div>
            </div>

            <div>
              <label for="email" class="block text-sm font-medium text-gray-700">Email address</label>
              <div class="mt-1 relative rounded-md shadow-sm">
                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <lucide-icon name="mail" class="h-5 w-5 text-gray-400"></lucide-icon>
                </div>
                <input id="email" type="email" formControlName="email"
                  class="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-lg p-2.5 border outline-none transition-colors"
                  [ngClass]="{'border-red-300 focus:ring-red-500 focus:border-red-500': submitted && f['email'].errors}"
                  placeholder="you@example.com">
              </div>
            </div>

            <div>
              <label for="password" class="block text-sm font-medium text-gray-700">Password</label>
              <div class="mt-1 relative rounded-md shadow-sm">
                <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <lucide-icon name="lock" class="h-5 w-5 text-gray-400"></lucide-icon>
                </div>
                <input id="password" type="password" formControlName="password"
                  class="focus:ring-indigo-500 focus:border-indigo-500 block w-full pl-10 sm:text-sm border-gray-300 rounded-lg p-2.5 border outline-none transition-colors"
                  [ngClass]="{'border-red-300 focus:ring-red-500 focus:border-red-500': submitted && f['password'].errors}"
                  placeholder="••••••••">
              </div>
              <div *ngIf="f['password'].value" class="mt-2 text-xs text-gray-500 flex justify-between">
                <span>Password strength:</span>
                <span [class.text-green-600]="f['password'].value.length >= 8" [class.text-red-500]="f['password'].value.length < 8">
                  {{ f['password'].value.length >= 8 ? 'Strong' : 'Weak' }}
                </span>
              </div>
            </div>

            <div>
              <button type="submit" [disabled]="isLoading() || registerForm.invalid"
                class="w-full flex justify-center py-2.5 px-4 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors disabled:opacity-70 disabled:cursor-not-allowed">
                <ng-container *ngIf="!isLoading()">Register</ng-container>
                <ng-container *ngIf="isLoading()">
                  <lucide-icon name="loader-2" class="animate-spin h-5 w-5 mr-2"></lucide-icon>
                  Registering...
                </ng-container>
              </button>
            </div>
          </form>

          <div class="mt-6">
            <div class="relative">
              <div class="absolute inset-0 flex items-center">
                <div class="w-full border-t border-gray-300"></div>
              </div>
              <div class="relative flex justify-center text-sm">
                <span class="px-2 bg-white text-gray-500">
                  Already have an account?
                </span>
              </div>
            </div>

            <div class="mt-6">
              <a routerLink="/auth/login"
                class="w-full flex justify-center py-2.5 px-4 border border-gray-300 rounded-lg shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors">
                Sign in
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class RegisterComponent {
  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  
  isLoading = this.authService.isLoading;
  submitted = false;

  registerForm = this.fb.group({
    firstName: ['', [Validators.required]],
    lastName: ['', [Validators.required]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(8)]]
  });

  get f() { return this.registerForm.controls; }

  onSubmit() {
    this.submitted = true;
    if (this.registerForm.invalid) return;

    this.authService.register(this.registerForm.value as any).subscribe();
  }
}
