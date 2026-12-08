import { CredentialSignInBody } from '@mogtrade/sdk/schemas/models';
import { type } from '@ngrx/signals';
import { eventGroup } from '@ngrx/signals/events';
export const authEvents = eventGroup({
  source: 'Auth',
  events: {
    credentialSignIn: type<CredentialSignInBody>(),
    signedIn: type<void>(),
    signOut: type<void>(),
  },
});
