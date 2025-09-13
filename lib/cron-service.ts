import cron from 'node-cron';
import User from '../models/User';
import { connectToDatabase } from './database';
import { getUpcomingEvents, refreshAccessToken } from './google-calendar';
import { makeReminderCall } from './twilio';

export function startCronJob() {
  // Run every minute to check for upcoming events
  cron.schedule('* * * * *', async () => {
    try {
      await connectToDatabase();
      
      // Find all users with Google tokens and phone numbers
      const users = await User.find({
        googleAccessToken: { $exists: true },
        googleRefreshToken: { $exists: true },
        phoneNumber: { $exists: true, $ne: null }
      });

      for (const user of users) {
        try {
          let accessToken = user.googleAccessToken!;
          
          // Try to get upcoming events
          let events;
          try {
            events = await getUpcomingEvents(accessToken, user.googleRefreshToken!);
          } catch (error) {
            // If token is expired, try to refresh it
            if (error instanceof Error && error.message.includes('invalid_grant')) {
              try {
                accessToken = await refreshAccessToken(user.googleRefreshToken!);
                // Update the user's access token
                user.googleAccessToken = accessToken;
                await user.save();
                
                // Try again with the new token
                events = await getUpcomingEvents(accessToken, user.googleRefreshToken!);
              } catch (refreshError) {
                console.error(`Failed to refresh token for user ${user.email}:`, refreshError);
                continue;
              }
            } else {
              console.error(`Failed to get events for user ${user.email}:`, error);
              continue;
            }
          }

          // Process each upcoming event
          for (const event of events) {
            if (event.summary && event.start) {
              const eventTime = event.start.dateTime || event.start.date;
              if (eventTime) {
                const eventDate = new Date(eventTime);
                const now = new Date();
                
                // Check if event is starting within the next 5 minutes
                const timeDiff = eventDate.getTime() - now.getTime();
                if (timeDiff > 0 && timeDiff <= 5 * 60 * 1000) {
                  console.log(`Sending reminder call for event: ${event.summary} to ${user.phoneNumber}`);
                  
                  const callSuccess = await makeReminderCall({
                    to: user.phoneNumber!,
                    eventTitle: event.summary || 'Calendar Event',
                    eventTime: eventDate.toLocaleString()
                  });

                  if (callSuccess) {
                    console.log(`Reminder call sent successfully for user ${user.email}`);
                  } else {
                    console.error(`Failed to send reminder call for user ${user.email}`);
                  }
                }
              }
            }
          }
        } catch (userError) {
          console.error(`Error processing user ${user.email}:`, userError);
        }
      }
    } catch (error) {
      console.error('Cron job error:', error);
    }
  });

  console.log('Cron job started - checking for upcoming events every minute');
}
