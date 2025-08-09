import { useState } from 'react';

export function useFormFields<T>(initialState: T) {
  const [fields, setFields] = useState<T>(initialState);

  function handleFieldChange(event: React.ChangeEvent<HTMLInputElement>) {
    setFields({
      ...fields,
      [event.target.name]: event.target.value
    });
  }

  return [fields, handleFieldChange] as const;
}