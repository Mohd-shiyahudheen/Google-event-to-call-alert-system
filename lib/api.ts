// API utility functions

// Logout API call
export const logoutUser = async (): Promise<void> => {
  try {
    const response = await fetch('/api/auth/logout', {
      method: 'POST',
    });

    if (!response.ok) {
      throw new Error('Logout failed');
    }
  } catch (error) {
    console.error('Logout error:', error);
    throw error;
  }
};

// Get current user info
export const getCurrentUser = async () => {
  try {
    const response = await fetch('/api/auth/me', {
      method: 'GET',
      credentials: 'include',
    });

    if (!response.ok) {
      throw new Error('Failed to get user info');
    }

    return await response.json();
  } catch (error) {
    console.error('Get user error:', error);
    throw error;
  }
};

// Update phone number
export const updatePhoneNumber = async (phoneNumber: string) => {
  try {
    const response = await fetch('/api/user/phone', {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ phoneNumber }),
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Failed to update phone number');
    }

    return data;
  } catch (error) {
    console.error('Update phone number error:', error);
    throw error;
  }
};

// Get Google OAuth URL
export const getGoogleAuthUrl = async () => {
  try {
    const response = await fetch('/api/auth/google', {
      method: 'GET',
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Failed to get Google auth URL');
    }

    return data;
  } catch (error) {
    console.error('Get Google auth URL error:', error);
    throw error;
  }
};

// Get calendar events
export const getCalendarEvents = async () => {
  try {
    const response = await fetch('/api/calendar/events', {
      method: 'GET',
      credentials: 'include',
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Failed to get calendar events');
    }

    return data;
  } catch (error) {
    console.error('Get calendar events error:', error);
    throw error;
  }
};

