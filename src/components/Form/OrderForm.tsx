import React from 'react';
import { useForm, SubmitHandler } from 'react-hook-form';
import { Button, Input, Select } from '../UI';
import { orderSchema } from '../../validation';
import { zodResolver } from '@hookform/resolvers/zod';
import { useCreateOrder } from '../../hooks';

interface OrderFormInputs {
  product: string;
  quantity: number;
  customer: string;
}

const OrderForm: React.FC = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<OrderFormInputs>({
    resolver: zodResolver(orderSchema)
  });
  const { mutate: createOrder, isLoading, error } = useCreateOrder();

  const onSubmit: SubmitHandler<OrderFormInputs> = data => {
    createOrder(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="p-4">
      <div className="mb-4">
        <label htmlFor="product" className="block text-sm font-medium text-gray-700">Product</label>
        <Select id="product" {...register('product')} aria-invalid={!!errors.product} aria-describedby="product-error">
          {/* Options would be dynamically loaded */}
          <option value="">Select a product</option>
          <option value="product1">Product 1</option>
          <option value="product2">Product 2</option>
        </Select>
        {errors.product && <p id="product-error" className="text-red-600">{errors.product.message}</p>}
      </div>
      <div className="mb-4">
        <label htmlFor="quantity" className="block text-sm font-medium text-gray-700">Quantity</label>
        <Input type="number" id="quantity" {...register('quantity')} aria-invalid={!!errors.quantity} aria-describedby="quantity-error" />
        {errors.quantity && <p id="quantity-error" className="text-red-600">{errors.quantity.message}</p>}
      </div>
      <div className="mb-4">
        <label htmlFor="customer" className="block text-sm font-medium text-gray-700">Customer</label>
        <Input type="text" id="customer" {...register('customer')} aria-invalid={!!errors.customer} aria-describedby="customer-error" />
        {errors.customer && <p id="customer-error" className="text-red-600">{errors.customer.message}</p>}
      </div>
      {error && <p className="text-red-600">{error.message}</p>}
      <Button type="submit" disabled={isLoading} className="mt-4">
        {isLoading ? 'Placing Order...' : 'Place Order'}
      </Button>
    </form>
  );
};

export default OrderForm;