import { TestBed, ComponentFixture } from '@angular/core/testing';
import { NewPasswordPage } from './new-password.page';
import { AuthService } from '@mogtrade/sdk/services';
import { ActivatedRoute, Router } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { of } from 'rxjs';
import { vi } from 'vitest';

describe('NewPasswordPage', () => {
  let component: NewPasswordPage;
  let fixture: ComponentFixture<NewPasswordPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NewPasswordPage],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: AuthService, useValue: { submitPasswordReset: vi.fn().mockReturnValue(of({})) } },
        { provide: Router, useValue: { navigate: vi.fn() } },
        { provide: ActivatedRoute, useValue: { snapshot: { queryParams: { token: 'test-token' } } } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(NewPasswordPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display new password title', () => {
    const title = fixture.nativeElement.querySelector('h3[hlmCardTitle]');
    expect(title?.textContent).toContain('Set New Password');
  });

  it('should have password input', () => {
    const passwordInput = fixture.nativeElement.querySelector('#password');
    expect(passwordInput).toBeTruthy();
  });

  it('should have continue button', () => {
    const button = fixture.nativeElement.querySelector('button[type="submit"]');
    expect(button).toBeTruthy();
    expect(button?.textContent).toContain('Continue');
  });
});