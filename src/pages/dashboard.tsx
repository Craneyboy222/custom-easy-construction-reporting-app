import React from 'react';
import Head from 'next/head';
import { Header, Footer, ProjectList, AnalyticsDashboard } from '../components';
import { useProjects, useAnalytics } from '../hooks';

const DashboardPage: React.FC = () => {
  const { projects, loading: projectsLoading, error: projectsError } = useProjects();
  const { analytics, loading: analyticsLoading, error: analyticsError } = useAnalytics();

  return (
    <div className="min-h-screen flex flex-col">
      <Head>
        <title>Dashboard - Enterprise Application</title>
      </Head>
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-4">Dashboard</h1>
        {projectsLoading || analyticsLoading ? (
          <p>Loading...</p>
        ) : (
          <>
            {projectsError && <p className="text-red-500">Error loading projects: {projectsError}</p>}
            {analyticsError && <p className="text-red-500">Error loading analytics: {analyticsError}</p>}
            <ProjectList projects={projects} />
            <AnalyticsDashboard analytics={analytics} />
          </>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default DashboardPage;
