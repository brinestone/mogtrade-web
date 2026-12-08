import { TestBed, ComponentFixture } from '@angular/core/testing';
import { ConfirmResetPage } from './confirm-reset.page';
import { AuthService } from '@mogtrade/sdk/services';
import { ActivatedRoute, Router } from '@angular/router';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { of } from 'rxjs';
import { vi } from 'vitest';

describe('ConfirmResetPage', () => {
  let fixture: ComponentFixture<ConfirmResetPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ConfirmResetPage],
      providers: [
        provideHttpClient(),
        provideHttpClientTesting(),
        { provide: AuthService, useValue: { confirmPasswordReset: vi.fn().mockReturnValue(of({})) } },
        { provide: Router, useValue: { navigate: vi.fn() } },
        { provide: ActivatedRoute, useValue: { snapshot: { queryParams: { token: 'test-token' } } } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ConfirmResetPage);
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should call confirmPasswordReset on init', () => {
    const authService = TestBed.inject(AuthService);
    expect(authService.confirmPasswordReset).toHaveBeenCalledWith({ token: 'test-token' });
  });
});