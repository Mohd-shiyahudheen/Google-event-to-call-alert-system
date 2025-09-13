import { startCronJob } from './cron-service';

export function initializeServices() {
  // Start the cron job for checking calendar events
  startCronJob();
  
  console.log('All services initialized successfully');
}
