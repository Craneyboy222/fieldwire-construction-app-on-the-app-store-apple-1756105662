import React from 'react';
import { NextPage } from 'next';
import { useSelector } from 'react-redux';
import { AppState } from '../redux/store';
import Layout from '../components/Layout';
import ProjectList from '../components/ProjectList';

const DashboardPage: NextPage = () => {
  const projects = useSelector((state: AppState) => state.projects);

  return (
    <Layout title="Dashboard">
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
      <ProjectList projects={projects} />
    </Layout>
  );
};

export default DashboardPage;