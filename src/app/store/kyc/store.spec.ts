import { KycStore } from './store';
import { kycEvents } from './events';
import { KycService } from '@mogtrade/sdk/services';
import { vi, describe, it, expect, beforeEach, afterEach } from 'vitest';
import { TestBed } from '@angular/core/testing';
import { of, throwError } from 'rxjs';

describe('KycStore', () => {
  let store: InstanceType<typeof KycStore>;
  let mockKycService: { 
    getKycStatus: ReturnType<typeof vi.fn>;
    beginKyc: ReturnType<typeof vi.fn>;
    updateKycProfile: ReturnType<typeof vi.fn>;
    getPresignedUploadUrl: ReturnType<typeof vi.fn>;
    updateKycDocuments: ReturnType<typeof vi.fn>;
  };
  let mockEvents: { 
    on: ReturnType<typeof vi.fn>; 
    dispatch: ReturnType<typeof vi.fn>; 
  };

  beforeEach(async () => {
    mockKycService = {
      getKycStatus: vi.fn().mockReturnValue(of({ status: 'pending', pending: ['profile'], isReady: false })),
      beginKyc: vi.fn().mockReturnValue(of({ expiresAt: Date.now() / 1000 + 3600 })),
      updateKycProfile: vi.fn().mockReturnValue(of({})),
      getPresignedUploadUrl: vi.fn().mockReturnValue(of({})),
      updateKycDocuments: vi.fn().mockReturnValue(of({})),
    };

    mockEvents = {
      on: vi.fn().mockReturnValue({ pipe: vi.fn() }),
      dispatch: vi.fn(),
    };

    await TestBed.configureTestingModule({
      providers: [
        { provide: KycService, useValue: mockKycService },
        { provide: kycEvents, useValue: mockEvents },
        KycStore,
      ],
    }).compileComponents();

    store = TestBed.inject(KycStore);
  });

  afterEach(() => {
    vi.clearAllMocks();
  });

  describe('initial state', () => {
    it('should have correct default state', () => {
      expect(store.status()).toBeNull();
      expect(store.expiresAt()).toBeNull();
      expect(store.verifyBefore()).toBeNull();
      expect(store.pendingActions()).toEqual([]);
      expect(store.isReady()).toBe(false);
      expect(store.profile()).toBeNull();
      expect(store.documents()).toEqual({});
      expect(store.presignedUrls()).toBeNull();
      expect(store.loading()).toBe(false);
      expect(store.error()).toBeNull();
    });
  });

  describe('loadStatus', () => {
    it('should set loading true when called', () => {
      store.loadStatus();
      expect(store.loading()).toBe(true);
    });

    it('should update state with status response', () => {
      const mockResponse = { 
        status: 'pending', 
        expiresAt: 1234567890, 
        verifyBefore: 1234567890, 
        pending: ['profile', 'documents'], 
        isReady: false 
      };
      mockKycService.getKycStatus.mockReturnValue(of(mockResponse));

      store.loadStatus();
      
      expect(mockKycService.getKycStatus).toHaveBeenCalled();
      expect(store.status()).toBe('pending');
      expect(store.expiresAt()).toBe(1234567890);
      expect(store.verifyBefore()).toBe(1234567890);
      expect(store.pendingActions()).toEqual(['profile', 'documents']);
      expect(store.isReady()).toBe(false);
      expect(store.loading()).toBe(false);
      expect(store.error()).toBeNull();
    });

    it('should handle error when loading status fails', () => {
      mockKycService.getKycStatus.mockReturnValue(throwError(() => new Error('Failed to load')));
      store.loadStatus();
      expect(store.loading()).toBe(false);
      expect(store.error()).toBe('Failed to load KYC status');
    });
  });

  describe('startKyc', () => {
    it('should set loading true when called', () => {
      store.startKyc();
      expect(store.loading()).toBe(true);
    });

    it('should update state with start KYC response', () => {
      const expiresAt = Date.now() / 1000 + 3600;
      mockKycService.beginKyc.mockReturnValue(of({ expiresAt }));

      store.startKyc();
      
      expect(mockKycService.beginKyc).toHaveBeenCalled();
      expect(store.status()).toBe('pending');
      expect(store.expiresAt()).toBe(expiresAt);
      expect(store.loading()).toBe(false);
      expect(store.error()).toBeNull();
    });

    it('should handle error when starting KYC fails', () => {
      mockKycService.beginKyc.mockReturnValue(throwError(() => new Error('Failed to start')));
      store.startKyc();
      expect(store.loading()).toBe(false);
      expect(store.error()).toBe('Failed to start KYC process');
    });
  });

  describe('updateProfile', () => {
    it('should set loading true when called', () => {
      store.updateProfile({ profile: { legalNames: 'John Doe' } });
      expect(store.loading()).toBe(true);
    });

    it('should update profile on success', () => {
      const profile = { legalNames: 'John Doe', gender: 'male' as const, dob: '1990-01-01' };
      mockKycService.updateKycProfile.mockReturnValue(of({}));
      
      store.updateProfile({ profile });
      
      expect(mockKycService.updateKycProfile).toHaveBeenCalledWith(profile);
      expect(store.profile()).toEqual(profile);
      expect(store.loading()).toBe(false);
      expect(store.error()).toBeNull();
    });

    it('should handle error when updating profile fails', () => {
      mockKycService.updateKycProfile.mockReturnValue(throwError(() => new Error('Failed to update')));
      store.updateProfile({ profile: { legalNames: 'John' } });
      expect(store.loading()).toBe(false);
      expect(store.error()).toBe('Failed to update profile');
    });
  });

  describe('getPresignedUrls', () => {
    it('should set loading true when called', () => {
      store.getPresignedUrls(['front', 'back']);
      expect(store.loading()).toBe(true);
    });

    it('should update presignedUrls on success', () => {
      const urls = { front: { url: 'http://test.com', objectName: 'front.jpg' } };
      mockKycService.getPresignedUploadUrl.mockReturnValue(of(urls));
      
      store.getPresignedUrls(['front']);
      
      expect(mockKycService.getPresignedUploadUrl).toHaveBeenCalledWith({ types: 'front' });
      expect(store.presignedUrls()).toEqual(urls);
      expect(store.loading()).toBe(false);
      expect(store.error()).toBeNull();
    });

    it('should handle error when getting presigned URLs fails', () => {
      mockKycService.getPresignedUploadUrl.mockReturnValue(throwError(() => new Error('Failed to get URLs')));
      store.getPresignedUrls(['front']);
      expect(store.loading()).toBe(false);
      expect(store.error()).toBe('Failed to get upload URLs');
    });
  });

  describe('uploadDocument', () => {
    beforeEach(() => {
      mockKycService.getPresignedUploadUrl.mockReturnValue(
        of({ front: { url: 'http://test.com/upload', objectName: 'front.jpg' } })
      );
      store.getPresignedUrls(['front']);
    });

    it('should set loading true when called', () => {
      const file = new File(['test'], 'test.jpg', { type: 'image/jpeg' });
      store.uploadDocument({ type: 'front', file, presignedUrl: { url: 'http://test.com', objectName: 'front.jpg' } });
      expect(store.loading()).toBe(true);
    });
  });

  describe('submitDocuments', () => {
    it('should set loading true when called', () => {
      store.submitDocuments();
      expect(store.loading()).toBe(true);
    });

    it('should call updateKycDocuments with current documents', () => {
      mockKycService.updateKycDocuments.mockReturnValue(of({}));
      store.submitDocuments();
      expect(mockKycService.updateKycDocuments).toHaveBeenCalled();
    });

    it('should handle error when submitting documents fails', () => {
      mockKycService.updateKycDocuments.mockReturnValue(throwError(() => new Error('Failed to submit')));
      store.submitDocuments();
      expect(store.loading()).toBe(false);
      expect(store.error()).toBe('Failed to submit documents');
    });
  });

  describe('clearError', () => {
    it('should clear error state', () => {
      store.setError('Test error');
      expect(store.error()).toBe('Test error');
      
      store.clearError();
      expect(store.error()).toBeNull();
    });
  });

  describe('setError', () => {
    it('should set error message', () => {
      store.setError('Custom error');
      expect(store.error()).toBe('Custom error');
    });
  });

  describe('removeDocument', () => {
    it('should remove document from state', () => {
      store.reset();
      store.removeDocument('front');
      expect(store.documents().front).toBeUndefined();
    });
  });

  describe('reset', () => {
    it('should reset state to defaults', () => {
      store.reset();
      
      expect(store.status()).toBeNull();
      expect(store.profile()).toBeNull();
      expect(store.error()).toBeNull();
    });
  });
});