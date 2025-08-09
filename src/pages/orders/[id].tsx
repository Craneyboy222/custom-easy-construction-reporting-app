import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import axios from 'axios';
import { NextPage } from 'next';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorAlert from '../../components/ErrorAlert';

const OrderDetailPage: NextPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (id) {
      axios.get(`/api/orders/${id}`)
        .then(response => {
          setOrder(response.data);
          setLoading(false);
        })
        .catch(error => {
          setError(error);
          setLoading(false);
        });
    }
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorAlert message="Failed to load order details." />;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Order Details</h1>
      <div className="mt-4">
        <p><strong>Order ID:</strong> {order.id}</p>
        <p><strong>Status:</strong> {order.status}</p>
        <p><strong>Total:</strong> ${order.total}</p>
        {/* Add more order details as needed */}
      </div>
    </div>
  );
};

export default OrderDetailPage;