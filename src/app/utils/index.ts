import { assertInInjectionContext, inject } from '@angular/core';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { Actions, ActionType, ofActionCompleted, ofActionDispatched } from '@ngxs/store';
import { map, merge } from 'rxjs';

export function actionsInProgress(action1: ActionType,...otherActions: ActionType[]) {
  assertInInjectionContext(actionsInProgress);
  const actions$ = inject(Actions);
  const allActions = [action1, ...otherActions]
  return toSignal(
    merge(
      ...allActions.flatMap((a) => [
        actions$.pipe(
          ofActionDispatched(a),
          map(() => true),
        ),
        actions$.pipe(
          ofActionCompleted(a),
          map(() => false),
        ),
      ]),
    ).pipe(
      takeUntilDestroyed()
    ),
    { initialValue: false },
  );
}
