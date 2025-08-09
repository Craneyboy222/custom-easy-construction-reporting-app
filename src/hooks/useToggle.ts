import { useState, useCallback } from 'react';

export const useToggle = (initialValue: boolean = false) => {
  const [state, setState] = useState<boolean>(initialValue);

  const toggle = useCallback(() => setState(state => !state), []);

  return [state, toggle] as const;
};