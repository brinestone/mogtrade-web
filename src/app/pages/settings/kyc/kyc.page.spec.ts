import { TestBed, ComponentFixture } from '@angular/core/testing';
import { KycPage } from './kyc.page';
import { KycStore } from '@mogtrade/app/store/kyc/store';
import { ActivatedRoute } from '@angular/router';
import { vi, describe, it, expect, beforeEach } from 'vitest';

describe('KycPage', () => {
  let component: KycPage;
  let fixture: ComponentFixture<KycPage>;
  let mockKycStore: {
    status: ReturnType<typeof vi.fn>;
    expiresAt: ReturnType<typeof vi.fn>;
    pendingActions: ReturnType<typeof vi.fn>;
    isReady: ReturnType<typeof vi.fn>;
    loading: ReturnType<typeof vi.fn>;
    error: ReturnType<typeof vi.fn>;
    startKyc: ReturnType<typeof vi.fn>;
    clearError: ReturnType<typeof vi.fn>;
  };

  beforeEach(async () => {
    mockKycStore = {
      status: vi.fn().mockReturnValue('not_started'),
      expiresAt: vi.fn().mockReturnValue(null),
      pendingActions: vi.fn().mockReturnValue([]),
      isReady: vi.fn().mockReturnValue(false),
      loading: vi.fn().mockReturnValue(false),
      error: vi.fn().mockReturnValue(null),
      startKyc: vi.fn(),
      clearError: vi.fn(),
    };

    await TestBed.configureTestingModule({
      imports: [KycPage],
      providers: [
        { provide: KycStore, useValue: mockKycStore },
        { provide: ActivatedRoute, useValue: { snapshot: { queryParams: {} } } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(KycPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  describe('Not Started State', () => {
    beforeEach(() => {
      mockKycStore.status.mockReturnValue('not_started');
      mockKycStore.pendingActions.mockReturnValue([]);
      fixture.detectChanges();
    });

    it('should display page title', () => {
      const title = fixture.nativeElement.querySelector('h1');
      expect(title?.textContent).toContain('Identity Verification');
    });

    it('should display description', () => {
      const desc = fixture.nativeElement.querySelector('p.text-muted-foreground');
      expect(desc?.textContent).toContain('Complete KYC verification to unlock full trading features and higher limits.');
    });

    it('should show Not Started status badge', () => {
      const badge = fixture.nativeElement.querySelector('span.inline-flex');
      expect(badge?.textContent).toContain('Not Started');
    });

    it('should show Start Verification button', () => {
      const button = fixture.nativeElement.querySelector('button');
      expect(button).toBeTruthy();
      expect(button?.textContent).toContain('Start Verification');
    });

    it('should call startKyc when button clicked', () => {
      const button = fixture.nativeElement.querySelector('button');
      button.click();
      expect(mockKycStore.startKyc).toHaveBeenCalled();
    });

    it('should show correct status message', () => {
      const message = fixture.nativeElement.querySelector('p.text-muted-foreground');
      expect(message?.textContent).toContain('You haven\'t started the KYC process yet');
    });

    it('should show all steps as upcoming', () => {
      const steps = fixture.nativeElement.querySelectorAll('div.pl-16');
      expect(steps.length).toBe(4);
    });
  });

  describe('Pending State', () => {
    beforeEach(() => {
      mockKycStore.status.mockReturnValue('pending');
      mockKycStore.pendingActions.mockReturnValue(['profile']);
      fixture.detectChanges();
    });

    it('should show Pending status badge', () => {
      const badge = fixture.nativeElement.querySelector('span.inline-flex');
      expect(badge?.textContent).toContain('Pending');
    });

    it('should show Continue Verification button', () => {
      const links = fixture.nativeElement.querySelectorAll('a');
      const linkArray: Element[] = Array.from(links);
      const continueLink = linkArray.find(a => a.textContent?.includes('Continue Verification'));
      expect(continueLink).toBeTruthy();
    });

    it('should show correct status message', () => {
      const message = fixture.nativeElement.querySelector('p.text-muted-foreground');
      expect(message?.textContent).toContain('Your KYC is in progress');
    });

    it('should show Profile step as current', () => {
      const text = fixture.nativeElement.textContent || '';
      expect(text).toContain('Current');
    });
  });

  describe('Verifying State', () => {
    beforeEach(() => {
      mockKycStore.status.mockReturnValue('verifying');
      mockKycStore.pendingActions.mockReturnValue([]);
      mockKycStore.expiresAt.mockReturnValue(1234567890);
      fixture.detectChanges();
    });

    it('should show Under Review status badge', () => {
      const badge = fixture.nativeElement.querySelector('span.inline-flex');
      expect(badge?.textContent).toContain('Under Review');
    });

    it('should show expires date', () => {
      const text = fixture.nativeElement.textContent || '';
      expect(text).toContain('Expires');
    });

    it('should show correct status message', () => {
      const message = fixture.nativeElement.querySelector('p.text-muted-foreground');
      expect(message?.textContent).toContain('Your documents are under review');
    });
  });

  describe('Verified State', () => {
    beforeEach(() => {
      mockKycStore.status.mockReturnValue('verified');
      mockKycStore.pendingActions.mockReturnValue([]);
      mockKycStore.isReady.mockReturnValue(true);
      fixture.detectChanges();
    });

    it('should show Verified status badge', () => {
      const badge = fixture.nativeElement.querySelector('span.inline-flex');
      expect(badge?.textContent).toContain('Verified');
    });

    it('should show Verified completion card', () => {
      const text = fixture.nativeElement.textContent || '';
      expect(text).toContain('Verification Complete');
    });

    it('should show all steps as completed', () => {
      const text = fixture.nativeElement.textContent || '';
      const completedCount = (text.match(/Completed/g) || []).length;
      expect(completedCount).toBeGreaterThanOrEqual(4);
    });
  });

  describe('Rejected State', () => {
    beforeEach(() => {
      mockKycStore.status.mockReturnValue('rejected');
      mockKycStore.pendingActions.mockReturnValue([]);
      fixture.detectChanges();
    });

    it('should show Rejected status badge', () => {
      const badge = fixture.nativeElement.querySelector('span.inline-flex');
      expect(badge?.textContent).toContain('Rejected');
    });

    it('should show Try Again button', () => {
      const links = fixture.nativeElement.querySelectorAll('a');
      const linkArray: Element[] = Array.from(links);
      const tryAgainLink = linkArray.find(a => a.textContent?.includes('Try Again'));
      expect(tryAgainLink).toBeTruthy();
    });

    it('should show correct status message', () => {
      const message = fixture.nativeElement.querySelector('p.text-muted-foreground');
      expect(message?.textContent).toContain('Your verification was rejected');
    });
  });

  describe('Expired State', () => {
    beforeEach(() => {
      mockKycStore.status.mockReturnValue('expired');
      mockKycStore.pendingActions.mockReturnValue([]);
      fixture.detectChanges();
    });

    it('should show Expired status badge', () => {
      const badge = fixture.nativeElement.querySelector('span.inline-flex');
      expect(badge?.textContent).toContain('Expired');
    });

    it('should show Continue Verification button', () => {
      const links = fixture.nativeElement.querySelectorAll('a');
      const linkArray: Element[] = Array.from(links);
      const continueLink = linkArray.find(a => a.textContent?.includes('Continue Verification'));
      expect(continueLink).toBeTruthy();
    });
  });

  describe('Pending Actions Alert', () => {
    beforeEach(() => {
      mockKycStore.status.mockReturnValue('pending');
      mockKycStore.pendingActions.mockReturnValue(['profile', 'documents']);
      fixture.detectChanges();
    });

    it('should show Action Required alert', () => {
      const text = fixture.nativeElement.textContent || '';
      expect(text).toContain('Action Required');
    });

    it('should list all pending actions', () => {
      const text = fixture.nativeElement.textContent || '';
      expect(text).toContain('profile');
      expect(text).toContain('documents');
    });
  });

  describe('Error State', () => {
    beforeEach(() => {
      mockKycStore.error.mockReturnValue('Failed to load KYC status');
      fixture.detectChanges();
    });

    it('should show error alert', () => {
      const text = fixture.nativeElement.textContent || '';
      expect(text).toContain('Error');
    });

    it('should show error message', () => {
      const text = fixture.nativeElement.textContent || '';
      expect(text).toContain('Failed to load KYC status');
    });

    it('should have dismiss button', () => {
      const buttons = fixture.nativeElement.querySelectorAll('button');
      const buttonArray: Element[] = Array.from(buttons);
      const dismissButton = buttonArray.find(b => b.textContent?.includes('Dismiss'));
      expect(dismissButton).toBeTruthy();
    });

    it('should call clearError when dismiss clicked', () => {
      const buttons = fixture.nativeElement.querySelectorAll('button');
      const buttonArray: Element[] = Array.from(buttons);
      const dismissButton = buttonArray.find(b => b.textContent?.includes('Dismiss'));
      if (dismissButton) {
        (dismissButton as HTMLElement).click();
        expect(mockKycStore.clearError).toHaveBeenCalled();
      }
    });
  });

  describe('Progress Stepper', () => {
    beforeEach(() => {
      mockKycStore.status.mockReturnValue('pending');
      mockKycStore.pendingActions.mockReturnValue(['profile']);
      fixture.detectChanges();
    });

    it('should display Verification Steps header', () => {
      const header = fixture.nativeElement.querySelector('h3');
      expect(header?.textContent).toContain('Verification Steps');
    });

    it('should show all four steps', () => {
      const text = fixture.nativeElement.textContent || '';
      expect(text).toContain('Profile');
      expect(text).toContain('Documents');
      expect(text).toContain('Submit');
      expect(text).toContain('Verified');
    });

    it('should show step descriptions', () => {
      const descriptions = fixture.nativeElement.querySelectorAll('p.text-sm.text-muted-foreground');
      expect(descriptions.length).toBeGreaterThanOrEqual(4);
    });
  });
});