import React from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { Button, Input } from '../UI';
import { profileSchema } from '../../validation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useUpdateProfile } from '../../hooks';

interface ProfileFormInputs {
  name: string;
  email: string;
}

const ProfileForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<ProfileFormInputs>({
    resolver: zodResolver(profileSchema)
  });
  const { mutate: updateProfile, isLoading, error } = useUpdateProfile();

  const onSubmit: SubmitHandler<ProfileFormInputs> = data => {
    updateProfile(data);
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
      {error && <p className="text-red-600">{error.message}</p>}
      <Button type="submit" disabled={isLoading} className="mt-4">
        {isLoading ? 'Updating...' : 'Update Profile'}
      </Button>
    </form>
  );
};

export default ProfileForm;