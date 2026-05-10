import { Component, signal, OnInit, Output, EventEmitter, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';

export type UserRole = 'ADMIN' | 'CUSTOMER' | 'UNAUTHENTICATED';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './navbar.html',
  styles: [`
    :host {
      display: block;
      font-family: 'Inter', system-ui, sans-serif;
    }
  `]
})
export class Navbar implements OnInit {
  role = signal<UserRole>('UNAUTHENTICATED');
  initials = signal<string>('');
  isMobile = signal<boolean>(false);
  isDrawerOpen = signal<boolean>(false);
  isDropdownOpen = signal<boolean>(false);

  @Output() logoutEvent = new EventEmitter<void>();

  constructor(private router: Router) {
    this.checkScreenSize();
  }

  ngOnInit(): void {
    this.loadUserFromToken();
  }

  @HostListener('window:resize')
  onResize() {
    this.checkScreenSize();
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (!target.closest('.user-dropdown-container')) {
      this.isDropdownOpen.set(false);
    }
  }

  private checkScreenSize() {
    this.isMobile.set(window.innerWidth < 768);
    if (!this.isMobile()) {
      this.isDrawerOpen.set(false);
    }
  }

  private loadUserFromToken() {
    const token = localStorage.getItem('jwt');
    if (token) {
      try {
        const parts = token.split('.');
        if (parts.length === 3) {
          const payload = JSON.parse(atob(parts[1]));
          const userRole = payload.role as UserRole || 'UNAUTHENTICATED';
          this.role.set(userRole);
          const name = payload.name || payload.sub || 'User';
          this.initials.set(name.substring(0, 2).toUpperCase());
        } else {
          this.role.set('UNAUTHENTICATED');
        }
      } catch (e) {
        this.role.set('UNAUTHENTICATED');
      }
    } else {
      this.role.set('UNAUTHENTICATED');
    }
  }

  toggleDrawer() {
    this.isDrawerOpen.update(v => !v);
  }

  closeDrawer() {
    this.isDrawerOpen.set(false);
  }

  toggleDropdown() {
    this.isDropdownOpen.update(v => !v);
  }

  logout() {
    localStorage.removeItem('jwt');
    this.role.set('UNAUTHENTICATED');
    this.initials.set('');
    this.logoutEvent.emit();
    this.router.navigate(['/auth/login']);
    this.closeDrawer();
    this.isDropdownOpen.set(false);
  }
}
