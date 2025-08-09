import React from 'react';
import Link from 'next/link';
import Head from 'next/head';
import { Header, Footer } from '../components';

const HomePage: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Head>
        <title>Enterprise Application - Home</title>
        <meta name="description" content="Welcome to our enterprise application. Manage your projects efficiently." />
      </Head>
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <h1 className="text-2xl font-bold mb-4">Welcome to the Enterprise Application</h1>
        <p className="mb-4">Manage your projects efficiently with our suite of tools designed for enterprise needs.</p>
        <div className="flex justify-around">
          <Link href="/dashboard">
            <a className="text-blue-500 hover:underline">Go to Dashboard</a>
          </Link>
          <Link href="/login">
            <a className="text-blue-500 hover:underline">Login</a>
          </Link>
          <Link href="/register">
            <a className="text-blue-500 hover:underline">Register</a>
          </Link>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default HomePage;
