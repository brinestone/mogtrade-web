import { TestBed, ComponentFixture } from '@angular/core/testing';
import { SignupPage } from './signup.page';
import { AuthService } from '@mogtrade/sdk/services';
import { AuthStore } from '@mogtrade/app/store/auth/store';
import { ActivatedRoute, Router } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { of } from 'rxjs';
import { Events } from '@ngrx/signals/events';
import { vi } from 'vitest';

describe('SignupPage', () => {
  let component: SignupPage;
  let fixture: ComponentFixture<SignupPage>;
  let mockEvents: { on: ReturnType<typeof vi.fn> };
  let mockAuthStore: { storeAccessToken: ReturnType<typeof vi.fn>; updatePrincipal: ReturnType<typeof vi.fn> };

  beforeEach(async () => {
    mockEvents = { on: vi.fn().mockReturnValue({ pipe: vi.fn() }) };
    mockAuthStore = { storeAccessToken: vi.fn(), updatePrincipal: vi.fn() };

    await TestBed.configureTestingModule({
      imports: [SignupPage],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: AuthService, useValue: { credentialSignUp: vi.fn().mockReturnValue(of({})) } },
        { provide: AuthStore, useValue: mockAuthStore },
        { provide: Router, useValue: { navigate: vi.fn() } },
        { provide: ActivatedRoute, useValue: { snapshot: { queryParams: {} } } },
        { provide: Events, useValue: mockEvents },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(SignupPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display signup title', () => {
    const title = fixture.nativeElement.querySelector('h3[hlmCardTitle]');
    expect(title?.textContent).toContain('Create Your Account');
  });

  it('should have first name, last name, and email inputs', () => {
    expect(fixture.nativeElement.querySelector('#firstName')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('#lastName')).toBeTruthy();
    expect(fixture.nativeElement.querySelector('#email')).toBeTruthy();
  });

  it('should have continue button', () => {
    const button = fixture.nativeElement.querySelector('button[type="submit"]');
    expect(button).toBeTruthy();
    expect(button?.textContent).toContain('Continue');
  });
});