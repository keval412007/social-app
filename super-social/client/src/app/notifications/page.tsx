
"use client";

import { useEffect, useState } from 'react';
import axios from '../../lib/axios';

export default function NotificationsPage() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const { data } = await axios.get('/api/notifications');
        setNotifications(data);
      } catch (error) {
        console.error('Failed to fetch notifications', error);
      }
    };
    fetchNotifications();
  }, []);

  const markAsRead = async (id: string) => {
    try {
      await axios.put(`/api/notifications/${id}/read`);
      setNotifications((prev) =>
        prev.map((notif: any) => (notif._id === id ? { ...notif, isRead: true } : notif))
      );
    } catch (error) {
      console.error('Failed to mark as read', error);
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-4xl font-bold">Notifications</h1>
      <div className="mt-8">
        {notifications.map((notification: any) => (
          <div
            key={notification._id}
            className={`mb-4 rounded-md border border-gray-300 p-4 ${
              notification.isRead ? 'bg-gray-100' : 'bg-white'
            }`}
          >
            <p>
              <strong>{notification.sender.username}</strong> {notification.type} your post.
            </p>
            {!notification.isRead && (
              <button onClick={() => markAsRead(notification._id)} className="mt-2 text-blue-500">
                Mark as Read
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
