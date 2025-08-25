import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { OrderList } from '../../components/OrderList';
import { Spinner } from '../../components/Spinner';
import { ErrorAlert } from '../../components/ErrorAlert';

const AdminOrdersPage: React.FC = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('/api/admin/orders')
      .then(response => setOrders(response.data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <Spinner />;
  if (error) return <ErrorAlert message={error} />;

  return (
    <div className="max-w-4xl mx-auto p-4">
      <OrderList orders={orders} />
    </div>
  );
};

export default AdminOrdersPage;