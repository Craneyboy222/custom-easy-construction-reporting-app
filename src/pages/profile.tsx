import React, { useState } from 'react';
import Head from 'next/head';
import { Header, Footer } from '../components';
import { useUser } from '../hooks';

const ProfilePage: React.FC = () => {
  const { user, updateUser, loading, error } = useUser();
  const [name, setName] = useState(user?.name || '');
  const [email, setEmail] = useState(user?.email || '');
  const [feedback, setFeedback] = useState('');

  const handleUpdate = async () => {
    try {
      await updateUser({ name, email });
      setFeedback('Profile updated successfully.');
    } catch (err) {
      setFeedback('Failed to update profile.');
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Head>
        <title>Profile - Enterprise Application</title>
      </Head>
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-4">Profile</h1>
        {loading ? (
          <p>Loading...</p>
        ) : (
          <>
            {error && <p className="text-red-500">Error loading profile: {error}</p>}
            <div className="mb-4">
              <label htmlFor="name" className="block text-sm font-medium text-gray-700">Name</label>
              <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
            </div>
            <div className="mb-4">
              <label htmlFor="email" className="block text-sm font-medium text-gray-700">Email</label>
              <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 block w-full border border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm" />
            </div>
            {feedback && <p className="text-green-500 mb-4">{feedback}</p>}
            <button onClick={handleUpdate} className="w-full py-2 px-4 bg-blue-600 text-white rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500">Update Profile</button>
          </>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default ProfilePage;
