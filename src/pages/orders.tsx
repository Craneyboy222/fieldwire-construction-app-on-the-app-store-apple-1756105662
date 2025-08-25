import React from 'react';
import { NextPage } from 'next';
import Layout from '../components/Layout';
import OrderList from '../components/OrderList';

const OrdersPage: NextPage = () => {
  return (
    <Layout title="Orders">
      <h1 className="text-3xl font-bold mb-6">Orders</h1>
      <OrderList />
    </Layout>
  );
};

export default OrdersPage;