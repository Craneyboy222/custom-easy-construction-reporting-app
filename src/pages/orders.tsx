import React from 'react';
import Head from 'next/head';
import { Header, Footer, OrderList } from '../components';
import { useOrders } from '../hooks';

const OrdersPage: React.FC = () => {
  const { orders, loading, error } = useOrders();

  return (
    <div className="min-h-screen flex flex-col">
      <Head>
        <title>Orders - Enterprise Application</title>
      </Head>
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-4">Orders</h1>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <>
            {error && <p className="text-red-500">Error loading orders: {error}</p>}
            <OrderList orders={orders} />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default OrdersPage;
