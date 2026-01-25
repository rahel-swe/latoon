import React, { createContext, useReducer, useContext } from 'react';
import type { SettingsDataType } from 'contracts';

type State = {
  data: SettingsDataType;
  dirty: Partial<Record<keyof SettingsDataType, boolean>>;
  version?: string;
};

type Action =
  | { type: 'SET_DATA'; payload: { data: SettingsDataType; version?: string } }
  | {
      type: 'UPDATE_SLICE';
      payload: { key: keyof SettingsDataType; value: any };
    }
  | { type: 'MARK_CLEAN'; payload: { key: keyof SettingsDataType } };

const SettingsContext = createContext<
  { state: State; dispatch: React.Dispatch<Action> } | undefined
>(undefined);

const DEFAULT_DATA: SettingsDataType = {
  account: { displayName: '', username: '', email: '' },
  notifications: { email: false, push: false, digest: 'off' },
  appearance: { theme: 'system', fontSize: 'md' },
  privacy: { profileVisibility: 'public', blocked: [] },
  security: { twoFA: false, sessions: [] },
  connectedApps: [],
  version: 'v0',
};

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case 'SET_DATA':
      return {
        data: action.payload.data,
        dirty: {},
        version: action.payload.version ?? state.version,
      };
    case 'UPDATE_SLICE':
      return {
        ...state,
        data: { ...state.data, [action.payload.key]: action.payload.value },
        dirty: { ...state.dirty, [action.payload.key]: true },
      };
    case 'MARK_CLEAN': {
      const { [action.payload.key]: _, ...rest } = state.dirty;
      return { ...state, dirty: rest };
    }
    default:
      return state;
  }
}

type Props = React.PropsWithChildren<{ initialData?: SettingsDataType }>;

export const SettingsProvider: React.FC<Props> = ({
  initialData,
  children,
}) => {
  const safe = initialData ?? DEFAULT_DATA; // ✅ guard against undefined
  const [state, dispatch] = useReducer(reducer, {
    data: safe,
    dirty: {},
    version: safe.version, // ✅ safe access
  });

  return (
    <SettingsContext.Provider value={{ state, dispatch }}>
      {children}
    </SettingsContext.Provider>
  );
};

export const useSettings = () => {
  const ctx = useContext(SettingsContext);
  if (!ctx) throw new Error('useSettings must be used within SettingsProvider');
  return ctx;
};
