import { google } from 'googleapis';

export interface CalendarEvent {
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

export async function getUpcomingEvents(accessToken: string, refreshToken: string): Promise<CalendarEvent[]> {
  try {
    const oauth2Client = new google.auth.OAuth2(
      process.env.GOOGLE_CLIENT_ID,
      process.env.GOOGLE_CLIENT_SECRET,
      process.env.GOOGLE_REDIRECT_URI
    );

    oauth2Client.setCredentials({
      access_token: accessToken,
      refresh_token: refreshToken,
    });

    const calendar = google.calendar({ version: 'v3', auth: oauth2Client });

    // Get events for the next 5 minutes
    const now = new Date();
    const fiveMinutesFromNow = new Date(now.getTime() + 5 * 60 * 1000);

    const response = await calendar.events.list({
      calendarId: 'primary',
      timeMin: now.toISOString(),
      timeMax: fiveMinutesFromNow.toISOString(),
      singleEvents: true,
      orderBy: 'startTime',
    });

    return response.data.items || [];
  } catch (error) {
    console.error('Google Calendar API error:', error);
    throw error;
  }
}

export async function refreshAccessToken(refreshToken: string): Promise<string> {
  try {
    const oauth2Client = new google.auth.OAuth2(
      process.env.GOOGLE_CLIENT_ID,
      process.env.GOOGLE_CLIENT_SECRET,
      process.env.GOOGLE_REDIRECT_URI
    );

    oauth2Client.setCredentials({
      refresh_token: refreshToken,
    });

    const { credentials } = await oauth2Client.refreshAccessToken();
    return credentials.access_token!;
  } catch (error) {
    console.error('Token refresh error:', error);
    throw error;
  }
}
