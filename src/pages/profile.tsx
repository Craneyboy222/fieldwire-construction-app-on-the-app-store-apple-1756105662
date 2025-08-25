import React from 'react';
import { NextPage } from 'next';
import { useSelector } from 'react-redux';
import { AppState } from '../redux/store';
import Layout from '../components/Layout';

const ProfilePage: NextPage = () => {
  const user = useSelector((state: AppState) => state.user);

  return (
    <Layout title="Profile">
      <div className="max-w-lg mx-auto mt-10">
        <h1 className="text-2xl font-semibold mb-4">User Profile</h1>
        <p>Email: {user.email}</p>
        <p>Name: {user.name}</p>
      </div>
    </Layout>
  );
};

export default ProfilePage;