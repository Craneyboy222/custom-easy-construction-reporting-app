import React from 'react';
import Head from 'next/head';
import { useRouter } from 'next/router';
import { Header, Footer, ProductDetail } from '../../components';
import { useProduct } from '../../hooks';

const ProductDetailPage: React.FC = () => {
  const router = useRouter();
  const { id } = router.query;
  const { product, loading, error } = useProduct(id as string);

  return (
    <div className="min-h-screen flex flex-col">
      <Head>
        <title>Product Detail - Enterprise Application</title>
      </Head>
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-4">Product Detail</h1>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <>
            {error && <p className="text-red-500">Error loading product: {error}</p>}
            {product && <ProductDetail product={product} />}
          </>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default ProductDetailPage;
