
"use client";

import { useEffect, useState } from 'react';
import axios from '../../lib/axios';

export default function FeedPage() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    const fetchPosts = async () => {
      try {
        const { data } = await axios.get('/api/posts');
        setPosts(data);
      } catch (error) {
        console.error('Failed to fetch posts', error);
      }
    };
    fetchPosts();
  }, []);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-4xl font-bold">Feed</h1>
      <div className="mt-8">
        {posts.map((post: any) => (
          <div key={post._id} className="mb-8 rounded-md border border-gray-300 p-4">
            <p>{post.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
