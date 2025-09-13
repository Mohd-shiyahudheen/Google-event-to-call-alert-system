'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '../../contexts/AuthContext';
import ProtectedRoute from '../../components/ProtectedRoute';
import { updatePhoneNumber, getGoogleAuthUrl, getCalendarEvents } from '../../lib/api';
import { Calendar, Phone, LogOut, RefreshCw } from 'lucide-react';

interface CalendarEvent {
  id?: string | null | undefined;
  summary?: string | null | undefined;
  start?: {
    dateTime?: string | null;
    date?: string | null;
  } | null | undefined;
  end?: {
    dateTime?: string | null;
    date?: string | null;
  } | null | undefined;
}

const Dashboard = () => {
  const router = useRouter();
  const { user, logout, refreshUser } = useAuth();
  const [phoneNumber, setPhoneNumber] = useState('');
  const [isUpdatingPhone, setIsUpdatingPhone] = useState(false);
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [isLoadingEvents, setIsLoadingEvents] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    if (user?.phoneNumber) {
      setPhoneNumber(user.phoneNumber);
    }
  }, [user]);

  const handleLogout = async () => {
    await logout();
    // logout() already handles the redirect to '/'
  };

  const handleUpdatePhone = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber.trim()) return;

    setIsUpdatingPhone(true);
    setMessage('');
    
    try {
      await updatePhoneNumber(phoneNumber);
      await refreshUser();
      setMessage(`✅ Phone number updated successfully! Your new number is: ${phoneNumber.replace(/\s+/g, '')}`);
    } catch (error) {
      setMessage('❌ Failed to update phone number. Please try again.');
    } finally {
      setIsUpdatingPhone(false);
    }
  };

  const handleGoogleAuth = async () => {
    try {
      const response = await getGoogleAuthUrl();
      window.location.href = response.authUrl;
    } catch (error) {
      setMessage('Failed to initiate Google authentication. Please try again.');
    }
  };


  const handleLoadEvents = async () => {
    if (!user?.googleId) {
      setMessage('Please connect your Google Calendar first.');
      return;
    }

    setIsLoadingEvents(true);
    setMessage('');
    
    try {
      const response = await getCalendarEvents();
      setEvents(response.events);
      setMessage(`Loaded ${response.events.length} upcoming events.`);
    } catch (error) {
      setMessage('Failed to load calendar events. Please try again.');
    } finally {
      setIsLoadingEvents(false);
    }
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="flex justify-between items-center mb-8">
              <h1 className="text-3xl font-bold text-gray-900">Calendar Reminder Dashboard</h1>
              <button
                onClick={handleLogout}
                className="flex items-center gap-2 bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700 transition-colors duration-200"
              >
                <LogOut size={20} />
                Logout
              </button>
            </div>

            {/* Message Display */}
            {message && (
              <div className={`mb-6 p-4 rounded-md ${
                message.includes('successfully') || message.includes('initiated')
                  ? 'bg-green-100 text-green-800 border border-green-200'
                  : 'bg-red-100 text-red-800 border border-red-200'
              }`}>
                {message}
              </div>
            )}

            {/* Current Phone Number Status */}
            <div className="mb-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-blue-900 mb-3 flex items-center gap-2">
                <Phone size={20} />
                Phone Number Status
              </h3>
              {user?.phoneNumber ? (
                <div className="flex items-center gap-3">
                  <span className="text-2xl font-mono font-bold text-blue-800 bg-blue-100 px-4 py-2 rounded-md">
                    {user.phoneNumber}
                  </span>
                  <span className="text-sm text-blue-600 bg-blue-100 px-2 py-1 rounded-full">
                    ✅ Active
                  </span>
                </div>
              ) : (
                <div className="flex items-center gap-3">
                  <span className="text-lg font-medium text-orange-600 bg-orange-100 px-4 py-2 rounded-md">
                    No phone number set
                  </span>
                  <span className="text-sm text-orange-600 bg-orange-100 px-2 py-1 rounded-full">
                    ⚠️ Setup Required
                  </span>
                </div>
              )}
              <p className="text-sm text-blue-700 mt-2">
                {user?.phoneNumber 
                  ? 'This number will receive automated call reminders for your calendar events.'
                  : 'Please set up your phone number below to receive automated call reminders.'
                }
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {/* Phone Number Setup */}
              <div className="bg-green-50 rounded-lg p-6">
                <h2 className="text-xl font-semibold text-green-900 mb-4 flex items-center gap-2">
                  <Phone size={24} />
                  {user?.phoneNumber ? 'Update Phone Number' : 'Phone Number Setup'}
                </h2>
                <form onSubmit={handleUpdatePhone} className="space-y-4">
                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Phone Number (with country code)
                    </label>
                    <input
                      type="tel"
                      id="phone"
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="+1234567890"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    disabled={isUpdatingPhone}
                    className="w-full bg-green-600 text-white py-2 px-4 rounded-md hover:bg-green-700 transition-colors duration-200 disabled:opacity-50"
                  >
                    {isUpdatingPhone ? 'Updating...' : 'Update Phone Number'}
                  </button>
                </form>
              </div>

              {/* Google Calendar Integration */}
              <div className="bg-purple-50 rounded-lg p-6">
                <h2 className="text-xl font-semibold text-purple-900 mb-4 flex items-center gap-2">
                  <Calendar size={24} />
                  Google Calendar
                </h2>
                <div className="space-y-4">
                  {!user?.googleId ? (
                    <button
                      onClick={handleGoogleAuth}
                      className="w-full bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-purple-700 transition-colors duration-200"
                    >
                      Connect Google Calendar
                    </button>
                  ) : (
                    <div className="space-y-3">
                      <button
                        onClick={handleLoadEvents}
                        disabled={isLoadingEvents}
                        className="w-full bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-purple-700 transition-colors duration-200 disabled:opacity-50 flex items-center justify-center gap-2"
                      >
                        {isLoadingEvents ? (
                          <>
                            <RefreshCw size={20} className="animate-spin" />
                            Loading...
                          </>
                        ) : (
                          <>
                            <RefreshCw size={20} />
                            Load Upcoming Events
                          </>
                        )}
                      </button>
                      <p className="text-sm text-gray-600">
                        Connected! The system will automatically check for events starting in the next 5 minutes.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Upcoming Events */}
            {events.length > 0 && (
              <div className="mt-8 bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
                  <Calendar size={20} />
                  Upcoming Events (Next 5 Minutes)
                </h3>
                <div className="space-y-3">
                  {events.map((event) => (
                    <div key={event.id || 'unknown'} className="bg-white p-4 rounded-md border border-gray-200">
                      <h4 className="font-medium text-gray-900">{event.summary || 'No title'}</h4>
                      <p className="text-sm text-gray-600">
                        Starts: {event.start ? new Date(event.start.dateTime || event.start.date || '').toLocaleString() : 'Unknown time'}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* System Status */}
            <div className="mt-8 bg-gray-50 rounded-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                System Status
              </h3>
              <p className="text-gray-600">
                The system automatically checks for upcoming calendar events every minute and will call your phone number 
                when an event is starting within the next 5 minutes. Make sure both your Google Calendar is connected 
                and your phone number is set up correctly.
              </p>
            </div>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
};

export default Dashboard;
