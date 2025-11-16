
"use client";

import { useEffect, useState } from 'react';
import axios from '../../lib/axios';

export default function ReelsPage() {
  const [reels, setReels] = useState([]);

  useEffect(() => {
    const fetchReels = async () => {
      try {
        const { data } = await axios.get('/api/reels');
        setReels(data);
      } catch (error) {
        console.error('Failed to fetch reels', error);
      }
    };
    fetchReels();
  }, []);

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-4xl font-bold">Reels</h1>
      <div className="mt-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {reels.map((reel: any) => (
          <div key={reel._id} className="rounded-md border border-gray-300 p-4">
            <video src={reel.video} controls className="w-full"></video>
            <p className="mt-2">{reel.caption}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
