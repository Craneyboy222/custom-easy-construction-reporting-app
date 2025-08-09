import React from 'react';
import { NextPage } from 'next';
import { LineChart, BarChart } from '../../components/Charts';

const AdminAnalyticsPage: NextPage = () => {
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Analytics</h1>
      <div className="mt-4">
        <h2 className="text-xl font-semibold">Sales Performance</h2>
        <LineChart data={/* Sales data */} />
        <h2 className="text-xl font-semibold mt-4">User Engagement</h2>
        <BarChart data={/* User engagement data */} />
      </div>
    </div>
  );
};

export default AdminAnalyticsPage;