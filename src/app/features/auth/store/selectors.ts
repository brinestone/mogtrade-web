import { createPropertySelectors, createSelector } from '@ngxs/store';
import { AUTH_STATE } from '.';

const authSlices = createPropertySelectors(AUTH_STATE);

export const isSignedIn = authSlices.signedIn;
export const selectPrincipal = authSlices.principal;
export const principalInitials = createSelector([authSlices.principal], (p) =>
  p?.names
    .split(' ', 3)
    .slice(0, 2)
    .map((v) => v[0])
    .join('')
    .toUpperCase(),
);
export const selectUserName = createSelector([authSlices.principal], (v) => v?.names ?? '');
