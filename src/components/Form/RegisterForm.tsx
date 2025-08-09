import React from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { Button, Input } from '../UI';
import { registerSchema } from '../../validation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useRegister } from '../../hooks';

interface RegisterFormInputs {
  name: string;
  email: string;
  password: string;
}

const RegisterForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<RegisterFormInputs>({
    resolver: zodResolver(registerSchema)
  });
  const { mutate: registerUser, isLoading, error } = useRegister();

  const onSubmit: SubmitHandler<RegisterFormInputs> = data => {
    registerUser(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-4">
      <div className="mb-4">
        <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
        <Input type="text" id="name" {...register('name')} aria-invalid={!!errors.name} aria-describedby="name-error" />
        {errors.name && <p id="name-error" className="text-red-600">{errors.name.message}</p>}
      </div>
      <div className="mb-4">
        <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
        <Input type="email" id="email" {...register('email')} aria-invalid={!!errors.email} aria-describedby="email-error" />
        {errors.email && <p id="email-error" className="text-red-600">{errors.email.message}</p>}
      </div>
      <div className="mb-4">
        <label htmlFor="password" className="block text-sm font-medium text-gray-700">Password</label>
        <Input type="password" id="password" {...register('password')} aria-invalid={!!errors.password} aria-describedby="password-error" />
        {errors.password && <p id="password-error" className="text-red-600">{errors.password.message}</p>}
      </div>
      {error && <p className="text-red-600">{error.message}</p>}
      <Button type="submit" disabled={isLoading} className="mt-4">
        {isLoading ? 'Registering...' : 'Register'}
      </Button>
    </form>
  );
};

export default RegisterForm;