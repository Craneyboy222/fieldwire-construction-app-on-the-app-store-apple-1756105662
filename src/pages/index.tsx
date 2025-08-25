import React from 'react';
import { NextPage } from 'next';
import Link from 'next/link';
import { useSelector } from 'react-redux';
import { AppState } from '../redux/store';
import Layout from '../components/Layout';
import { Button } from '../components/UI';

const HomePage: NextPage = () => {
  const user = useSelector((state: AppState) => state.user);

  return (
    <Layout title="Home">
      <div className="flex flex-col items-center justify-center h-screen">
        <h1 className="text-4xl font-bold mb-4">Welcome to Project Management App</h1>
        {user.isAuthenticated ? (
          <Link href="/dashboard"><Button>Go to Dashboard</Button></Link>
        ) : (
          <Link href="/login"><Button>Login</Button></Link>
        )}
      </div>
    </Layout>
  );
};

export default HomePage;