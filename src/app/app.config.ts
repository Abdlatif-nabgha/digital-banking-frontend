import { ApplicationConfig, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { provideToastr } from 'ngx-toastr';
import { authInterceptor } from './core/interceptors/auth.interceptor';
import { importProvidersFrom } from '@angular/core';
import { LucideAngularModule, Mail, Lock, Loader2, LayoutDashboard, WalletCards, User, LogOut, Bell, Menu, X, Wallet, CreditCard, Plus, PiggyBank, CheckCircle, XCircle, Copy, ArrowDownLeft, ArrowUpRight, ArrowRightLeft, AlignLeft, Send, FileText, ShieldCheck, Landmark, ArrowDownToLine, ArrowUpFromLine } from 'lucide-angular';

import { routes } from './app.routes';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideAnimationsAsync(),
    provideHttpClient(withInterceptors([authInterceptor])),
    importProvidersFrom(LucideAngularModule.pick({ Mail, Lock, Loader2, LayoutDashboard, WalletCards, User, LogOut, Bell, Menu, X, Wallet, CreditCard, Plus, PiggyBank, CheckCircle, XCircle, Copy, ArrowDownLeft, ArrowUpRight, ArrowRightLeft, AlignLeft, Send, FileText, ShieldCheck, Landmark, ArrowDownToLine, ArrowUpFromLine })),
    provideToastr({
      timeOut: 3000,
      positionClass: 'toast-top-right',
      preventDuplicates: true,
      progressBar: true
    })
  ]
};
