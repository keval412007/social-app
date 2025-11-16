
"use client";

import { useState, useEffect } from 'react';
import axios from '../../lib/axios';

export default function AdminPage() {
  const [users, setUsers] = useState([]);
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const usersRes = await axios.get('/api/admin/users'); // Assuming admin API endpoints
        setUsers(usersRes.data);
        const postsRes = await axios.get('/api/admin/posts');
        setPosts(postsRes.data);
      } catch (error) {
        console.error('Failed to fetch admin data', error);
      }
    };
    fetchData();
  }, []);

  const verifyUser = async (id: string) => {
    try {
      await axios.put(`/api/admin/users/${id}/verify`);
      setUsers((prev) =>
        prev.map((user: any) => (user._id === id ? { ...user, isVerified: true } : user))
      );
    } catch (error) {
      console.error('Failed to verify user', error);
    }
  };

  const deletePost = async (id: string) => {
    try {
      await axios.delete(`/api/admin/posts/${id}`);
      setPosts((prev) => prev.filter((post: any) => post._id !== id));
    } catch (error) {
      console.error('Failed to delete post', error);
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-4xl font-bold">Admin Dashboard</h1>

      <h2 className="mt-8 text-2xl font-bold">Users</h2>
      <div className="mt-4">
        {users.map((user: any) => (
          <div key={user._id} className="mb-4 rounded-md border border-gray-300 p-4">
            <p>
              {user.username} ({user.email}) - {user.isVerified ? 'Verified' : 'Not Verified'}
            </p>
            {!user.isVerified && (
              <button onClick={() => verifyUser(user._id)} className="mt-2 text-blue-500">
                Verify
              </button>
            )}
          </div>
        ))}
      </div>

      <h2 className="mt-8 text-2xl font-bold">Posts</h2>
      <div className="mt-4">
        {posts.map((post: any) => (
          <div key={post._id} className="mb-4 rounded-md border border-gray-300 p-4">
            <p>{post.content}</p>
            <button onClick={() => deletePost(post._id)} className="mt-2 text-red-500">
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
