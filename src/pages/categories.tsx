import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { CategoryList } from '../components/CategoryList';
import { Spinner } from '../components/Spinner';
import { ErrorAlert } from '../components/ErrorAlert';

const CategoriesPage: React.FC = () => {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('/api/categories')
      .then(response => setCategories(response.data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner />;
  if (error) return <ErrorAlert message={error} />;

  return (
    <div className="max-w-4xl mx-auto p-4">
      <CategoryList categories={categories} />
    </div>
  );
};

export default CategoriesPage;