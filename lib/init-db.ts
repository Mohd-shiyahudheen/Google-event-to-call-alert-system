import { connectToDatabase } from './database';

// Global database initialization flag
let dbInitialized = false;

export const ensureDatabaseConnection = async () => {
  if (dbInitialized) {
    return;
  }

  try {
    await connectToDatabase();
    dbInitialized = true;
  } catch (error) {
    console.error('Failed to initialize database:', error);
    throw error;
  }
};

// Auto-initialize in development
if (process.env.NODE_ENV === 'development') {
  ensureDatabaseConnection().catch(console.error);
}
