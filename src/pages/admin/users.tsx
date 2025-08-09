import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { NextPage } from 'next';
import LoadingSpinner from '../../components/LoadingSpinner';
import ErrorAlert from '../../components/ErrorAlert';

const AdminUsersPage: NextPage = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    axios.get('/api/users')
      .then(response => {
        setUsers(response.data);
        setLoading(false);
      })
      .catch(error => {
        setError(error);
        setLoading(false);
      });
  }, []);

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorAlert message="Failed to load users." />;

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Manage Users</h1>
      <ul className="mt-4">
        {users.map(user => (
          <li key={user.id} className="mb-2">
            <p><strong>Name:</strong> {user.name}</p>
            <p><strong>Email:</strong> {user.email}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default AdminUsersPage;