
"use client";

import { useEffect, useState } from 'react';
import axios from '../../lib/axios';
import { io } from 'socket.io-client';

const socket = io(process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000');

export default function ChatPage() {
  const [messages, setMessages] = useState<any[]>([]);
  const [newMessage, setNewMessage] = useState('');
  const [receiverId, setReceiverId] = useState(''); // This would typically come from a selected chat

  useEffect(() => {
    // Join a room (e.g., based on user ID or chat ID)
    socket.emit('joinRoom', 'someRoomId'); // Replace with actual room ID logic

    socket.on('message', (message) => {
      setMessages((prevMessages) => [...prevMessages, message]);
    });

    return () => {
      socket.off('message');
    };
  }, []);

  const fetchMessages = async (id: string) => {
    try {
      const { data } = await axios.get(`/api/chat/${id}`);
      setMessages(data);
    } catch (error) {
      console.error('Failed to fetch messages', error);
    }
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newMessage.trim() || !receiverId) return;

    try {
      const { data } = await axios.post('/api/chat', {
        receiver: receiverId,
        content: newMessage,
      });
      socket.emit('sendMessage', data); // Emit message to server for real-time update
      setNewMessage('');
    } catch (error) {
      console.error('Failed to send message', error);
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-4xl font-bold">Chat</h1>
      <div className="mt-4 flex flex-col gap-4">
        <input
          type="text"
          placeholder="Receiver ID (for demo)"
          value={receiverId}
          onChange={(e) => setReceiverId(e.target.value)}
          className="rounded-md border border-gray-300 p-3"
        />
        <button onClick={() => fetchMessages(receiverId)} className="rounded-md bg-green-600 p-3 text-white">
          Load Messages
        </button>
      </div>
      <div className="mt-8 h-96 overflow-y-scroll rounded-md border border-gray-300 p-4">
        {messages.map((message, index) => (
          <div key={index} className="mb-2">
            <strong>{message.sender}:</strong> {message.content}
          </div>
        ))}
      </div>
      <form onSubmit={handleSendMessage} className="mt-4 flex gap-2">
        <input
          type="text"
          placeholder="Type a message..."
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          className="flex-grow rounded-md border border-gray-300 p-3"
        />
        <button type="submit" className="rounded-md bg-blue-600 p-3 text-white">
          Send
        </button>
      </form>
    </div>
  );
}
