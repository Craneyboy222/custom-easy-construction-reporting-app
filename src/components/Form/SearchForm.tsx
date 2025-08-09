import React from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { Button, Input } from '../UI';

interface SearchFormInputs {
  query: string;
}

const SearchForm: React.FC = () => {
  const { register, handleSubmit } = useForm<SearchFormInputs>();

  const onSubmit: SubmitHandler<SearchFormInputs> = data => {
    console.log('Search query:', data.query);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex items-center space-x-2 p-4">
      <Input type="text" {...register('query')} placeholder="Search..." aria-label="Search" />
      <Button type="submit">Search</Button>
    </form>
  );
};

export default SearchForm;