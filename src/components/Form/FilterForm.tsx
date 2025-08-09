import React from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { Button, Select } from '../UI';

interface FilterFormInputs {
  category: string;
  status: string;
}

const FilterForm: React.FC = () => {
  const { register, handleSubmit } = useForm<FilterFormInputs>();

  const onSubmit: SubmitHandler<FilterFormInputs> = data => {
    console.log('Filter criteria:', data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex items-center space-x-2 p-4">
      <Select {...register('category')} aria-label="Category">
        <option value="">All Categories</option>
        <option value="category1">Category 1</option>
        <option value="category2">Category 2</option>
      </Select>
      <Select {...register('status')} aria-label="Status">
        <option value="">All Statuses</option>
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
      </Select>
      <Button type="submit">Apply Filters</Button>
    </form>
  );
};

export default FilterForm;