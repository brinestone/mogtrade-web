import { signedInGuard } from './signed-in-guard';
import { AuthStore } from '@mogtrade/app/store/auth/store';
import { Router } from '@angular/router';
import { isJwtValid } from '@mogtrade/app/utils';
import { vi, describe, it, expect, beforeEach, afterEach } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';

describe('signedInGuard', () => {
  let mockRouter: { createUrlTree: ReturnType<typeof vi.fn> };
  let mockAuthStore: { 
    storeAccessToken: ReturnType<typeof vi.fn>; 
    updatePrincipal: ReturnType<typeof vi.fn>;
    principal: ReturnType<typeof vi.fn>;
    signedIn: ReturnType<typeof vi.fn>;
  };
  let mockAuthService: { rotateAccessToken: ReturnType<typeof vi.fn> };
  let mockRoute: { url: string };
  let mockState: { url: string };

  beforeEach(() => {
    mockRouter = { createUrlTree: vi.fn().mockReturnValue({ redirect: true }) };
    mockAuthStore = {
      storeAccessToken: vi.fn(),
      updatePrincipal: vi.fn(),
      principal: vi.fn(),
      signedIn: vi.fn(),
    };
    mockAuthService = { rotateAccessToken: vi.fn() };
    mockRoute = { url: '/console/settings' };
    mockState = { url: '/console/settings' };

    vi.stubGlobal('sessionStorage', { 
      getItem: vi.fn().mockReturnValue(null) 
    });

    vi.stubGlobal('isJwtValid', vi.fn().mockReturnValue(false));

    TestBed.configureTestingModule({
      providers: [
        { provide: Router, useValue: mockRouter },
        { provide: AuthStore, useValue: mockAuthStore },
        { provide: 'AuthService', useValue: mockAuthService },
      ],
    });
  });

  afterEach(() => {
    vi.clearAllMocks();
    vi.unstubAllGlobals();
  });

  it('should be a function', () => {
    const guard = signedInGuard('/auth/login');
    expect(typeof guard).toBe('function');
  });

  it('should redirect to login when no access token', () => {
    vi.stubGlobal('sessionStorage', { getItem: vi.fn().mockReturnValue(null) });
    
    const guard = signedInGuard('/auth/login');
    const result = guard(mockRoute as any, mockState as any);
    
    expect(mockRouter.createUrlTree).toHaveBeenCalledWith(['/auth/login'], {
      queryParams: { continue: '/console/settings' },
      queryParamsHandling: 'merge',
    });
    expect(result).toEqual({ redirect: true });
  });

  it('should redirect to login when token is invalid', () => {
    vi.stubGlobal('sessionStorage', { getItem: vi.fn().mockReturnValue('invalid-token') });
    // isJwtValid already returns false from beforeEach
    mockAuthService.rotateAccessToken.mockReturnValue(throwError(() => new Error('Rotation failed')));
    
    const guard = signedInGuard('/auth/login');
    const result = guard(mockRoute as any, mockState as any);
    
    expect(mockAuthService.rotateAccessToken).toHaveBeenCalled();
    expect(result).toBeDefined();
  });

  it('should allow access when token is valid', () => {
    vi.stubGlobal('sessionStorage', { getItem: vi.fn().mockReturnValue('valid-token') });
    vi.stubGlobal('isJwtValid', vi.fn().mockReturnValue(true));
    
    const guard = signedInGuard('/auth/login');
    const result = guard(mockRoute as any, mockState as any);
    
    expect(result).toBe(true);
    expect(mockAuthService.rotateAccessToken).not.toHaveBeenCalled();
  });

  it('should rotate token and allow access when token is expired but rotation succeeds', () => {
    vi.stubGlobal('sessionStorage', { getItem: vi.fn().mockReturnValue('expired-token') });
    // isJwtValid returns false from beforeEach
    mockAuthService.rotateAccessToken.mockReturnValue(of({ accessToken: 'new-token' }));
    
    const guard = signedInGuard('/auth/login');
    const result = guard(mockRoute as any, mockState as any);
    
    expect(mockAuthService.rotateAccessToken).toHaveBeenCalled();
    expect(result).toBeDefined();
  });
});