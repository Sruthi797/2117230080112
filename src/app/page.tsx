"use client";
import { useEffect, useState } from 'react';


import { loggingMiddleware } from '../middleware/logger';
import { getPrioritizedData } from '../utils/priorityEngine';

export default function CampusDashboard() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const fetchNotifications = async () => {
      // Mandatory Logging: Requirement from Pre-Test Setup
      loggingMiddleware("API_FETCH", "Fetching campus notifications");
      
      try {
        const response = await fetch('http://20.207.122.201/evaluation-service/notifications');
        const data = await response.json();
        
        
        const sorted = getPrioritizedData(data.notifications);
       setNotifications(sorted);
        
        loggingMiddleware("SUCCESS", `Successfully prioritized ${sorted.length} items`);
     } catch (error: any) {
    loggingMiddleware("ERROR", error.message);
}
    };
    fetchNotifications();
  }, []);

  return (
    <main className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-3xl mx-auto">
        <header className="mb-10">
          <h1 className="text-3xl font-bold text-gray-900">Campus Notification Platform</h1>
          <p className="text-gray-500 text-sm">Sorted by Priority & Recency</p>
        </header>

        <div className="grid gap-4">
          {notifications.map((note: any) => (
            <div key={note.ID} className="bg-white p-6 rounded-xl shadow-sm border-l-8 border-indigo-600 border border-gray-200">
              <div className="flex justify-between items-center mb-2">
                <span className={`text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wider ${
                  note.Type === 'Result' ? 'bg-red-100 text-red-700' : 
                  note.Type === 'Placement' ? 'bg-yellow-100 text-yellow-700' : 'bg-blue-100 text-blue-700'
                }`}>
                  {note.Type}
                </span>
                <span className="text-gray-400 text-xs">
                  {new Date(note.Timestamp).toLocaleString()}
                </span>
              </div>
              <p className="text-gray-800 font-semibold text-lg">{note.Message}</p>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}