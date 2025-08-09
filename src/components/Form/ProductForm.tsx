import React from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { Button, Input, TextArea } from '../UI';
import { productSchema } from '../../validation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useCreateProduct } from '../../hooks';

interface ProductFormInputs {
  name: string;
  description: string;
  price: number;
}

const ProductForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<ProductFormInputs>({
    resolver: zodResolver(productSchema)
  });
  const { mutate: createProduct, isLoading, error } = useCreateProduct();

  const onSubmit: SubmitHandler<ProductFormInputs> = data => {
    createProduct(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-4">
      <div className="mb-4">
        <label htmlFor="name" className="block text-sm font-medium text-gray-700">Product Name</label>
        <Input type="text" id="name" {...register('name')} aria-invalid={!!errors.name} aria-describedby="name-error" />
        {errors.name && <p id="name-error" className="text-red-600">{errors.name.message}</p>}
      </div>
      <div className="mb-4">
        <label htmlFor="description" className="block text-sm font-medium text-gray-700">Description</label>
        <TextArea id="description" {...register('description')} aria-invalid={!!errors.description} aria-describedby="description-error" />
        {errors.description && <p id="description-error" className="text-red-600">{errors.description.message}</p>}
      </div>
      <div className="mb-4">
        <label htmlFor="price" className="block text-sm font-medium text-gray-700">Price</label>
        <Input type="number" id="price" {...register('price')} aria-invalid={!!errors.price} aria-describedby="price-error" />
        {errors.price && <p id="price-error" className="text-red-600">{errors.price.message}</p>}
      </div>
      {error && <p className="text-red-600">{error.message}</p>}
      <Button type="submit" disabled={isLoading} className="mt-4">
        {isLoading ? 'Creating...' : 'Create Product'}
      </Button>
    </form>
  );
};

export default ProductForm;