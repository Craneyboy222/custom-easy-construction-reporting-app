import { useState } from 'react';

interface ValidationRules {
  [key: string]: (value: any) => string | null;
}

export const useValidation = <T>(initialValues: T, validationRules: ValidationRules) => {
  const [errors, setErrors] = useState<{ [key in keyof T]?: string }>({});

  const validate = (name: keyof T, value: any) => {
    const error = validationRules[name](value);
    setErrors((prevErrors) => ({ ...prevErrors, [name]: error }));
  };

  return { errors, validate };
};