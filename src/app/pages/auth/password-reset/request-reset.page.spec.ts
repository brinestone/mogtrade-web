import { TestBed, ComponentFixture } from '@angular/core/testing';
import { RequestResetPage } from './request-reset.page';
import { AuthService } from '@mogtrade/sdk/services';
import { Router } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { of } from 'rxjs';
import { vi } from 'vitest';

describe('RequestResetPage', () => {
  let component: RequestResetPage;
  let fixture: ComponentFixture<RequestResetPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RequestResetPage],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: AuthService, useValue: { requestPasswordReset: vi.fn().mockReturnValue(of({})) } },
        { provide: Router, useValue: { navigate: vi.fn() } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(RequestResetPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should display request reset title', () => {
    const title = fixture.nativeElement.querySelector('h3[hlmCardTitle]');
    expect(title?.textContent).toContain('Reset Your Password');
  });

  it('should have email input', () => {
    const emailInput = fixture.nativeElement.querySelector('#email');
    expect(emailInput).toBeTruthy();
  });

  it('should have send reset link button', () => {
    const button = fixture.nativeElement.querySelector('button[type="submit"]');
    expect(button).toBeTruthy();
    expect(button?.textContent).toContain('Send Reset Link');
  });
});