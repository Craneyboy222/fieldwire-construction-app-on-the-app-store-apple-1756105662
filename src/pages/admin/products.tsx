import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { ProductList } from '../../components/ProductList';
import { Spinner } from '../../components/Spinner';
import { ErrorAlert } from '../../components/ErrorAlert';

const AdminProductsPage: React.FC = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('/api/admin/products')
      .then(response => setProducts(response.data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner />;
  if (error) return <ErrorAlert message={error} />;

  return (
    <div className="max-w-4xl mx-auto p-4">
      <ProductList products={products} />
    </div>
  );
};

export default AdminProductsPage;