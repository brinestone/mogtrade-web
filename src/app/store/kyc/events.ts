import { type } from '@ngrx/signals';
import { eventGroup } from '@ngrx/signals/events';

export const kycEvents = eventGroup({
  source: 'KYC',
  events: {
    statusLoaded: type<{ status: any }>(),
    profileUpdated: type<{ profile: any }>(),
    documentsUpdated: type<{ documents: any }>(),
    presignedUrlsLoaded: type<{ urls: any }>(),
    verificationSubmitted: type<void>(),
    kycStarted: type<{ expiresAt: string }>(),
    error: type<{ message: string }>(),
  },
});