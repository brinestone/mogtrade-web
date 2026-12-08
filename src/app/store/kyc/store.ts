import { inject, Provider } from '@angular/core';
import { KycService } from '@mogtrade/sdk/services';
import { patchState, signalStore, withHooks, withMethods, withState } from '@ngrx/signals';
import { produce } from 'immer';
import { rxMethod } from '@ngrx/signals/rxjs-interop';
import { tap, catchError, of, switchMap } from 'rxjs';
import { kycEvents } from './events';
import { injectDispatch } from '@ngrx/signals/events';

export interface KycDocument {
  objectName: string;
  url: string;
  fingerprint: string;
}

export interface KycProfile {
  legalNames?: string;
  gender?: 'male' | 'female' | 'undefined';
  dob?: string;
  address?: Record<string, unknown>;
}

export interface PresignedUrls {
  front?: { url: string; objectName: string; expiresAt: number; allowedTypes: string[]; httpMethod: string };
  back?: { url: string; objectName: string; expiresAt: number; allowedTypes: string[]; httpMethod: string };
  selfie?: { url: string; objectName: string; expiresAt: number; allowedTypes: string[]; httpMethod: string };
  proofOfAddress?: { url: string; objectName: string; expiresAt: number; allowedTypes: string[]; httpMethod: string };
}

export interface KycStoreState {
  status: 'pending' | 'verifying' | 'verified' | 'rejected' | 'expired' | null;
  expiresAt: number | null;
  verifyBefore: number | null;
  pendingActions: string[];
  isReady: boolean;
  profile: KycProfile | null;
  documents: Partial<Record<keyof PresignedUrls, KycDocument>>;
  presignedUrls: PresignedUrls | null;
  loading: boolean;
  error: string | null;
}

const defaultState: KycStoreState = {
  status: null,
  expiresAt: null,
  verifyBefore: null,
  pendingActions: [],
  isReady: false,
  profile: null,
  documents: {},
  presignedUrls: null,
  loading: false,
  error: null,
};

export const KycStore = signalStore(
  withState(defaultState),
  withMethods((store, kycService = inject(KycService), dispatch = injectDispatch(kycEvents)) => ({
    loadStatus: rxMethod<void>(
      switchMap(() => {
        patchState(store, { loading: true, error: null });
        return kycService.getKycStatus().pipe(
          tap((response) => {
            const status = response.status ?? 'pending';
            patchState(store, (state) =>
              produce(state, (draft) => {
                draft.status = status;
                draft.expiresAt = response.expiresAt ?? null;
                draft.verifyBefore = response.verifyBefore ?? null;
                draft.pendingActions = response.pending ?? [];
                draft.isReady = response.isReady ?? false;
                draft.loading = false;
              }),
            );
            dispatch.statusLoaded({ status: response });
          }),
          catchError((err) => {
            const message = err.error?.error ?? err.message ?? 'Failed to load KYC status';
            patchState(store, { loading: false, error: message });
            dispatch.error({ message });
            return of(null);
          }),
        );
      }),
    ),

    startKyc: rxMethod<void>(
      switchMap(() => {
        patchState(store, { loading: true, error: null });
        return kycService.beginKyc().pipe(
          tap((response) => {
            patchState(store, (state) =>
              produce(state, (draft) => {
                draft.status = 'pending';
                draft.expiresAt = response.expiresAt ? new Date(response.expiresAt).getTime() / 1000 : null;
                draft.loading = false;
              }),
            );
            dispatch.kycStarted({ expiresAt: response.expiresAt });
          }),
          catchError((err) => {
            const message = err.error?.error ?? err.message ?? 'Failed to start KYC process';
            patchState(store, { loading: false, error: message });
            dispatch.error({ message });
            return of(null);
          }),
        );
      }),
    ),

    updateProfile: rxMethod<{ profile: KycProfile }>(
      switchMap(({ profile }) => {
        patchState(store, { loading: true, error: null });
        return kycService.updateKycProfile(profile as any).pipe(
          tap(() => {
            patchState(store, (state) =>
              produce(state, (draft) => {
                draft.profile = { ...draft.profile, ...profile };
                draft.loading = false;
              }),
            );
            dispatch.profileUpdated({ profile });
          }),
          catchError((err) => {
            const message = err.error?.error ?? err.message ?? 'Failed to update profile';
            patchState(store, { loading: false, error: message });
            dispatch.error({ message });
            return of(null);
          }),
        );
      }),
    ),

    getPresignedUrls: rxMethod<string[]>(
      switchMap((documentTypes) => {
        patchState(store, { loading: true, error: null });
        return kycService.getPresignedUploadUrl({ types: documentTypes.join(',') } as any).pipe(
          tap((response) => {
            patchState(store, (state) =>
              produce(state, (draft) => {
                draft.presignedUrls = response as any;
                draft.loading = false;
              }),
            );
            dispatch.presignedUrlsLoaded({ urls: response });
          }),
          catchError((err) => {
            const message = err.error?.error ?? err.message ?? 'Failed to get upload URLs';
            patchState(store, { loading: false, error: message });
            dispatch.error({ message });
            return of(null);
          }),
        );
      }),
    ),

    uploadDocument: rxMethod<{ type: keyof PresignedUrls; file: File; presignedUrl: { url: string; objectName: string } }>(
      switchMap(({ type, file, presignedUrl }) => {
        patchState(store, { loading: true, error: null });

        const calculateFingerprint = async (file: File): Promise<string> => {
          const buffer = await file.arrayBuffer();
          const hashBuffer = await crypto.subtle.digest('SHA-256', buffer);
          return Array.from(new Uint8Array(hashBuffer))
            .map((b) => b.toString(16).padStart(2, '0'))
            .join('');
        };

        return new Promise<void>((resolve) => {
          calculateFingerprint(file).then((fingerprint) => {
            fetch(presignedUrl.url, {
              method: 'PUT',
              body: file,
              headers: { 'Content-Type': file.type },
            })
              .then((response) => {
                if (!response.ok) throw new Error('Upload failed');
                patchState(store, (state) =>
                  produce(state, (draft) => {
                    draft.documents[type] = {
                      objectName: presignedUrl.objectName,
                      url: presignedUrl.url,
                      fingerprint,
                    };
                    draft.loading = false;
                  }),
                );
                dispatch.documentsUpdated({ documents: store.documents() });
                resolve();
              })
              .catch((err) => {
                const message = err.message ?? 'Failed to upload document';
                patchState(store, { loading: false, error: message });
                dispatch.error({ message });
                resolve();
              });
          });
        });
      }),
    ),

    submitDocuments: rxMethod<void>(
      switchMap(() => {
        patchState(store, { loading: true, error: null });
        const docs = store.documents();
        return kycService.updateKycDocuments(docs as any).pipe(
          tap(() => {
            patchState(store, (state) =>
              produce(state, (draft) => {
                draft.loading = false;
              }),
            );
          }),
          catchError((err) => {
            const message = err.error?.error ?? err.message ?? 'Failed to submit documents';
            patchState(store, { loading: false, error: message });
            dispatch.error({ message });
            return of(null);
          }),
        );
      }),
    ),

    clearError() {
      patchState(store, { error: null });
    },

    setError(message: string) {
      patchState(store, { error: message });
    },

    removeDocument(type: keyof PresignedUrls) {
      patchState(store, (state) => produce(state, (draft) => {
        delete draft.documents[type];
      }));
    },

    reset() {
      patchState(store, defaultState);
    },
  })),
  withHooks({
    onInit(store) {
      store.loadStatus();
    },
  }),
);

export function provideKycStore() {
  return [{ provide: KycService }, { provide: KycStore, multi: false }] as Provider[];
}