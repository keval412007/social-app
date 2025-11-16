
"use client";

import { useEffect, useState } from 'react';
import axios from '../../../lib/axios';
import { useParams } from 'next/navigation';

export default function ProfilePage() {
  const [user, setUser] = useState<any>(null);
  const params = useParams();
  const { id } = params;

  useEffect(() => {
    if (id) {
      const fetchUser = async () => {
        try {
          const { data } = await axios.get(`/api/profile/${id}`);
          setUser(data);
        } catch (error) {
          console.error('Failed to fetch user', error);
        }
      };
      fetchUser();
    }
  }, [id]);

  if (!user) {
    return <div>Loading...</div>;
  }

  return (
    <div className="container mx-auto p-4">
      <div className="relative h-48 w-full rounded-md bg-gray-300">
        {user.banner && <img src={user.banner} alt="Banner" className="h-full w-full object-cover" />}
      </div>
      <div className="relative -mt-16 ml-8 h-32 w-32 rounded-full border-4 border-white bg-gray-400">
        {user.profilePic && <img src={user.profilePic} alt="Profile" className="h-full w-full rounded-full object-cover" />}
      </div>
      <div className="mt-4">
        <h1 className="text-4xl font-bold">{user.username}</h1>
        <p className="mt-2 text-gray-600">{user.bio}</p>
      </div>
    </div>
  );
}
