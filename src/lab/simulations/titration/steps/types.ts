import type { Dispatch } from 'react';
import type { TitrationAction, TitrationState } from '../machine';

export interface StepProps {
  state: TitrationState;
  dispatch: Dispatch<TitrationAction>;
  demo: boolean;
}
