
"use client";

import { useEffect, useState } from 'react';
import axios from '../../lib/axios';

export default function ExplorePage() {
  const [posts, setPosts] = useState([]); // This would ideally be AI-recommended posts

  useEffect(() => {
    const fetchExploreContent = async () => {
      try {
        const { data } = await axios.get('/api/explore'); // Assuming an explore API endpoint
        setPosts(data);
      } catch (error) {
        console.error('Failed to fetch explore content', error);
      }
    };
    fetchExploreContent();
  }, []);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-4xl font-bold">Explore</h1>
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post: any) => (
          <div key={post._id} className="rounded-md border border-gray-300 p-4">
            <p>{post.content}</p>
            {post.media && <img src={post.media} alt="Post media" className="mt-2 w-full" />}
          </div>
        ))}
      </div>
    </div>
  );
}
