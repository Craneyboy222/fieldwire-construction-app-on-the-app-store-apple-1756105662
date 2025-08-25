import React from 'react';
import { NextPage } from 'next';
import Layout from '../components/Layout';
import ProductList from '../components/ProductList';

const ProductsPage: NextPage = () => {
  return (
    <Layout title="Products">
      <h1 className="text-3xl font-bold mb-6">Products</h1>
      <ProductList />
    </Layout>
  );
};

export default ProductsPage;