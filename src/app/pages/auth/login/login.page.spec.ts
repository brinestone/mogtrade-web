import { TestBed, ComponentFixture } from '@angular/core/testing';
import { LoginPage } from './login.page';
import { AuthService } from '@mogtrade/sdk/services';
import { AuthStore } from '@mogtrade/app/store/auth/store';
import { ActivatedRoute, Router } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { of } from 'rxjs';
import { vi } from 'vitest';

describe('LoginPage', () => {
  let component: LoginPage;
  let fixture: ComponentFixture<LoginPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginPage],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        {
          provide: AuthService,
          useValue: { credentialSignIn: vi.fn().mockReturnValue(of({ accessToken: 'mock-token' })) },
        },
        {
          provide: AuthStore,
          useValue: { storeAccessToken: vi.fn(), updatePrincipal: vi.fn() },
        },
        { provide: Router, useValue: { navigateByUrl: vi.fn() } },
        { provide: ActivatedRoute, useValue: { snapshot: { queryParams: {} } } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(LoginPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display login title', () => {
    const title = fixture.nativeElement.querySelector('h3[hlmCardTitle]');
    expect(title?.textContent).toContain('Sign into Your Account');
  });

  it('should have email input', () => {
    const emailInput = fixture.nativeElement.querySelector('#email');
    expect(emailInput).toBeTruthy();
  });

  it('should have continue button', () => {
    const button = fixture.nativeElement.querySelector('button[type="submit"]');
    expect(button).toBeTruthy();
    expect(button?.textContent).toContain('Continue');
  });
});