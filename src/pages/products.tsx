import React from 'react';
import Head from 'next/head';
import { Header, Footer, ProductList } from '../components';
import { useProducts } from '../hooks';

const ProductsPage: React.FC = () => {
  const { products, loading, error } = useProducts();

  return (
    <div className="min-h-screen flex flex-col">
      <Head>
        <title>Products - Enterprise Application</title>
      </Head>
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-4">Products</h1>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <>
            {error && <p className="text-red-500">Error loading products: {error}</p>}
            <ProductList products={products} />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default ProductsPage;
