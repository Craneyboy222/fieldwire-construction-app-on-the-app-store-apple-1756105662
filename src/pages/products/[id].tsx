import React from 'react';
import { NextPage } from 'next';
import { useRouter } from 'next/router';
import Layout from '../../components/Layout';

const ProductDetailPage: NextPage = () => {
  const router = useRouter();
  const { id } = router.query;

  return (
    <Layout title="Product Details">
      <h1 className="text-3xl font-bold mb-6">Product Detail - {id}</h1>
      <div>Product details content here...</div>
    </Layout>
  );
};

export default ProductDetailPage;