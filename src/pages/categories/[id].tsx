import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import axios from 'axios';
import { NextPage } from 'next';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorAlert from '../../components/ErrorAlert';

const CategoryDetailPage: NextPage = () => {
  const router = useRouter();
  const { id } = router.query;
  const [category, setCategory] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (id) {
      axios.get(`/api/categories/${id}`)
        .then(response => {
          setCategory(response.data);
          setLoading(false);
        })
        .catch(error => {
          setError(error);
          setLoading(false);
        });
    }
  }, [id]);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorAlert message="Failed to load category details." />;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Category Details</h1>
      <div className="mt-4">
        <p><strong>Name:</strong> {category.name}</p>
        <p><strong>Description:</strong> {category.description}</p>
        {/* Add more category details as needed */}
      </div>
    </div>
  );
};

export default CategoryDetailPage;