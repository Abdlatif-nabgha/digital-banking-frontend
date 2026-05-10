import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Navbar } from './navbar';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { of } from 'rxjs';

describe('Navbar', () => {
  let component: Navbar;
  let fixture: ComponentFixture<Navbar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        Navbar,
        RouterModule.forRoot([])
      ],
      providers: [
        provideAnimationsAsync(),
        {
          provide: ActivatedRoute,
          useValue: { params: of({}) }
        }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(Navbar);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should initialize role as UNAUTHENTICATED when no token exists', () => {
    localStorage.removeItem('jwt');
    component.ngOnInit();
    expect(component.role()).toBe('UNAUTHENTICATED');
  });

  it('should emit logout event and clear token on logout', () => {
    spyOn(component.logoutEvent, 'emit');
    localStorage.setItem('jwt', 'fake.token.here');
    
    component.logout();
    
    expect(localStorage.getItem('jwt')).toBeNull();
    expect(component.role()).toBe('UNAUTHENTICATED');
    expect(component.logoutEvent.emit).toHaveBeenCalled();
  });
  
  it('should parse role from token correctly', () => {
    // Create a mock token with ADMIN role
    const header = btoa(JSON.stringify({ alg: 'HS256', typ: 'JWT' }));
    const payload = btoa(JSON.stringify({ role: 'ADMIN', name: 'John Doe' }));
    const signature = 'signature';
    localStorage.setItem('jwt', `${header}.${payload}.${signature}`);
    
    component.ngOnInit();
    expect(component.role()).toBe('ADMIN');
    expect(component.initials()).toBe('JO');
  });
});
