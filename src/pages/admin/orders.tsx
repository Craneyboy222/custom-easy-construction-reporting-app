import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { NextPage } from 'next';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorAlert from '../../components/ErrorAlert';

const AdminOrdersPage: NextPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('/api/orders')
      .then(response => {
        setOrders(response.data);
        setLoading(false);
      })
      .catch(error => {
        setError(error);
        setLoading(false);
      });
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorAlert message="Failed to load orders." />;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Manage Orders</h1>
      <ul className="mt-4">
        {orders.map(order => (
          <li key={order.id} className="mb-2">
            <p><strong>Order ID:</strong> {order.id}</p>
            <p><strong>Status:</strong> {order.status}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AdminOrdersPage;