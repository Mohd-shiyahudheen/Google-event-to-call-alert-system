import { NextRequest, NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import User from '@/models/User';
import { connectToDatabase } from '@/lib/database';
import { getUpcomingEvents, refreshAccessToken } from '@/lib/google-calendar';

export async function GET(request: NextRequest) {
  try {
    await connectToDatabase();

    const token = request.cookies.get('token')?.value;
    if (!token) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET!) as { userId: string };
    const user = await User.findById(decoded.userId);

    if (!user) {
      return NextResponse.json({ error: 'User not found' }, { status: 404 });
    }

    if (!user.googleAccessToken || !user.googleRefreshToken) {
      return NextResponse.json({ error: 'Google Calendar not connected' }, { status: 400 });
    }

    let accessToken = user.googleAccessToken;
    let events;

    try {
      events = await getUpcomingEvents(accessToken, user.googleRefreshToken);
    } catch (error) {
      // If token is expired, try to refresh it
      if (error instanceof Error && error.message.includes('invalid_grant')) {
        try {
          accessToken = await refreshAccessToken(user.googleRefreshToken);
          // Update the user's access token
          user.googleAccessToken = accessToken;
          await user.save();
          
          // Try again with the new token
          events = await getUpcomingEvents(accessToken, user.googleRefreshToken);
        } catch (refreshError) {
          console.error('Failed to refresh token:', refreshError);
          return NextResponse.json({ error: 'Failed to refresh Google token' }, { status: 500 });
        }
      } else {
        console.error('Failed to get events:', error);
        return NextResponse.json({ error: 'Failed to fetch calendar events' }, { status: 500 });
      }
    }

    return NextResponse.json({
      success: true,
      events: events.map(event => ({
        id: event.id,
        summary: event.summary,
        start: event.start,
        end: event.end
      }))
    });
  } catch (error) {
    console.error('Get events error:', error);
    return NextResponse.json(
      { error: 'Failed to fetch calendar events' },
      { status: 500 }
    );
  }
}
