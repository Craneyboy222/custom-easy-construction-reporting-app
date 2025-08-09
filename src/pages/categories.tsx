import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { NextPage } from 'next';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorAlert from '../components/ErrorAlert';

const CategoriesPage: NextPage = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('/api/categories')
      .then(response => {
        setCategories(response.data);
        setLoading(false);
      })
      .catch(error => {
        setError(error);
        setLoading(false);
      });
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorAlert message="Failed to load categories." />;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Categories</h1>
      <ul className="mt-4">
        {categories.map(category => (
          <li key={category.id} className="mb-2">
            <a href={`/categories/${category.id}`} className="text-blue-500">{category.name}</a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default CategoriesPage;