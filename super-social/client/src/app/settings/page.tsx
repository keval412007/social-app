
"use client";

import { useState } from 'react';
import axios from '../../lib/axios';

export default function SettingsPage() {
  const [darkMode, setDarkMode] = useState(false);
  const [privacySettings, setPrivacySettings] = useState({
    accountVisible: true,
    readReceipts: true,
  });

  const handleSaveSettings = async () => {
    try {
      await axios.put('/api/settings', { darkMode, privacySettings }); // Assuming a settings API endpoint
      alert('Settings saved successfully!');
    } catch (error) {
      console.error('Failed to save settings', error);
      alert('Failed to save settings.');
    }
  };

  return (
    <div className="container mx-auto p-4">
      <h1 className="text-4xl font-bold">Settings</h1>

      <div className="mt-8">
        <h2 className="text-2xl font-bold">Display</h2>
        <div className="mt-4 flex items-center gap-2">
          <input
            type="checkbox"
            id="darkMode"
            checked={darkMode}
            onChange={() => setDarkMode(!darkMode)}
            className="h-5 w-5"
          />
          <label htmlFor="darkMode">Dark Mode</label>
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-2xl font-bold">Privacy</h2>
        <div className="mt-4 flex flex-col gap-2">
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="accountVisible"
              checked={privacySettings.accountVisible}
              onChange={() =>
                setPrivacySettings({ ...privacySettings, accountVisible: !privacySettings.accountVisible })
              }
              className="h-5 w-5"
            />
            <label htmlFor="accountVisible">Account Visible to Public</label>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="checkbox"
              id="readReceipts"
              checked={privacySettings.readReceipts}
              onChange={() =>
                setPrivacySettings({ ...privacySettings, readReceipts: !privacySettings.readReceipts })
              }
              className="h-5 w-5"
            />
            <label htmlFor="readReceipts">Send Read Receipts</label>
          </div>
        </div>
      </div>

      <button onClick={handleSaveSettings} className="mt-8 rounded-md bg-blue-600 p-3 text-white">
        Save Settings
      </button>
    </div>
  );
}
