import { AuthStore } from './store';
import { authEvents } from './events';
import { AuthService } from '@mogtrade/sdk/services';
import { vi, describe, it, expect, beforeEach, afterEach } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';

describe('AuthStore', () => {
  let store: InstanceType<typeof AuthStore>;
  let mockAuthService: {
    credentialSignIn: ReturnType<typeof vi.fn>;
    rotateAccessToken: ReturnType<typeof vi.fn>;
  };
  let mockEvents: {
    on: ReturnType<typeof vi.fn>;
    dispatch: ReturnType<typeof vi.fn>;
  };

  beforeEach(async () => {
    mockAuthService = {
      credentialSignIn: vi.fn().mockReturnValue(of({ accessToken: 'mock-token' })),
      rotateAccessToken: vi.fn().mockReturnValue(of({ accessToken: 'refreshed-token' })),
    };

    mockEvents = {
      on: vi.fn().mockReturnValue({ pipe: vi.fn() }),
      dispatch: vi.fn(),
    };

    vi.stubGlobal('sessionStorage', {
      getItem: vi.fn().mockReturnValue(null),
      setItem: vi.fn(),
      removeItem: vi.fn(),
    });

    vi.stubGlobal('localStorage', {
      getItem: vi.fn().mockReturnValue(null),
      setItem: vi.fn(),
      removeItem: vi.fn(),
    });

    await TestBed.configureTestingModule({
      providers: [
        { provide: AuthService, useValue: mockAuthService },
        { provide: authEvents, useValue: mockEvents },
        AuthStore,
      ],
    }).compileComponents();

    store = TestBed.inject(AuthStore);
  });

  afterEach(() => {
    vi.clearAllMocks();
    vi.unstubAllGlobals();
  });

  describe('initial state', () => {
    it('should have correct default state', () => {
      expect(store.principal()).toBeNull();
      expect(store.accessToken()).toBeNull();
      expect(store.signedIn()).toBe(false);
      expect(store.signingIn()).toBe(false);
      expect(store.deviceId()).toBeDefined();
    });
  });

  describe('initializeDeviceId', () => {
    it('should set deviceId', () => {
      store.initializeDeviceId();
      expect(store.deviceId()).toBeTruthy();
    });
  });

  describe('updatePrincipal', () => {
    it('should update principal and signedIn status', () => {
      const token = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyLCJjdXN0b21fZmllbGRzIjp7ImRpc3BsYXlfbmFtZSI6IkpvaG4gRG9lIiwiZW1haWwiOiJqb2huQGV4YW1wbGUuY29tIiwiZW1haWxfdmVyaWZpZWQiOnRydWUsInBob3RvIjpudWxsfX0.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c';
      
      store.updatePrincipal(token);
      
      expect(store.accessToken()).toBe(token);
      expect(store.signedIn()).toBe(true);
      expect(store.principal()).toBeDefined();
      expect(store.principal()?.id).toBe('1234567890');
      expect(store.principal()?.displayName).toBe('John Doe');
      expect(store.principal()?.email).toBe('john@example.com');
    });
  });

  describe('storeAccessToken', () => {
    it('should store token in sessionStorage and update state', () => {
      const token = 'test-token';
      store.storeAccessToken(token);
      
      expect(sessionStorage.setItem).toHaveBeenCalledWith('act', token);
      expect(store.accessToken()).toBe(token);
    });
  });

  describe('signIn', () => {
    it('should call authService.credentialSignIn with credentials and deviceId', async () => {
      const credentials = { email: 'test@example.com', password: 'password123' };
      const result = await store.signIn(credentials).toPromise();
      
      expect(mockAuthService.credentialSignIn).toHaveBeenCalledWith(credentials, {
        headers: { 'X-D-Id': store.deviceId() },
      });
      expect(result).toEqual({ accessToken: 'mock-token' });
    });

    it('should handle sign in error', async () => {
      mockAuthService.credentialSignIn.mockReturnValue(throwError(() => new Error('Invalid credentials')));
      
      const credentials = { email: 'test@example.com', password: 'wrong' };
      
      await expect(store.signIn(credentials).toPromise()).rejects.toThrow('Invalid credentials');
    });
  });

  describe('rotateToken', () => {
    it('should call authService.rotateAccessToken with deviceId', async () => {
      const result = await store.rotateToken().toPromise();
      
      expect(mockAuthService.rotateAccessToken).toHaveBeenCalledWith({
        headers: { 'X-D-Id': store.deviceId() },
      });
      expect(result).toEqual({ accessToken: 'refreshed-token' });
    });

    it('should handle token rotation error', async () => {
      mockAuthService.rotateAccessToken.mockReturnValue(throwError(() => new Error('Rotation failed')));
      
      await expect(store.rotateToken().toPromise()).rejects.toThrow('Rotation failed');
    });
  });

  describe('reset', () => {
    it('should reset state to defaults and clear sessionStorage', () => {
      store.reset();
      
      expect(store.principal()).toBeNull();
      expect(store.accessToken()).toBeNull();
      expect(store.signedIn()).toBe(false);
      expect(sessionStorage.removeItem).toHaveBeenCalledWith('act');
    });
  });
});