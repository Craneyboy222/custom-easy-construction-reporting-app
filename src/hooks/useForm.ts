import { useState } from 'react';

interface FormState<T> {
  values: T;
  errors: { [key in keyof T]?: string };
}

export const useForm = <T extends Record<string, any>>(initialState: T) => {
  const [formState, setFormState] = useState<FormState<T>>({ values: initialState, errors: {} });

  const handleChange = (name: keyof T, value: any) => {
    setFormState((prevState) => ({
      ...prevState,
      values: { ...prevState.values, [name]: value }
    }));
  };

  const setError = (name: keyof T, error: string) => {
    setFormState((prevState) => ({
      ...prevState,
      errors: { ...prevState.errors, [name]: error }
    }));
  };

  const resetForm = () => setFormState({ values: initialState, errors: {} });

  return { ...formState, handleChange, setError, resetForm };
};