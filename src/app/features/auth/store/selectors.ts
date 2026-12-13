import { createPropertySelectors, createSelector } from '@ngxs/store';
import { AUTH_STATE } from '.';

const authSlices = createPropertySelectors(AUTH_STATE);

export const isSignedIn = createSelector([authSlices.principal], (v) => !!v);
