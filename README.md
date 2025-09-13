# Calendar Reminder App

A comprehensive web application that integrates Google Calendar with Twilio phone call reminders. Users can login with Google OAuth, connect their Google Calendar, and receive automated phone call reminders for upcoming events.

## 🎯 Features

### Core Functionality
- **Google OAuth Authentication** - Login with Google account
- **Phone Number Setup** - Enter phone number for reminders with validation
- **Google Calendar Integration** - Access to user's calendar events
- **Automated Reminders** - Phone calls for events starting within 5 minutes
- **Real-time Dashboard** - Modern, responsive interface with live updates

### Technical Features
- **JWT Authentication** - Secure token-based session management
- **Cron Job System** - Background monitoring every minute
- **Token Refresh** - Automatic handling of expired Google tokens
- **Error Handling** - Robust error handling and logging
- **Input Validation** - Server-side validation for all inputs

## 🏗️ Tech Stack

- **Frontend**: Next.js 15 + TypeScript + Tailwind CSS + shadcn/ui
- **Backend**: Node.js + TypeScript + MongoDB
- **Authentication**: Google OAuth 2.0 + JWT
- **Phone Calls**: Twilio API
- **Scheduling**: Node-cron
- **Database**: MongoDB with Mongoose

## 🚀 Quick Start

### Prerequisites
1. **Node.js** (v18 or higher)
2. **MongoDB** (local or cloud instance)
3. **Google Cloud Console** account
4. **Twilio** account

### Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Set up environment variables** in `.env.local`:
   ```env
   # Database
   MONGODB_URI=mongodb://localhost:27017/calendar-reminder-app
   
   # JWT Secret
   JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
   
   # Google OAuth
   GOOGLE_CLIENT_ID=your-google-client-id
   GOOGLE_CLIENT_SECRET=your-google-client-secret
   GOOGLE_REDIRECT_URI=http://localhost:3001/api/auth/google/callback
   
   # Twilio Configuration
   TWILIO_ACCOUNT_SID=your-twilio-account-sid
   TWILIO_AUTH_TOKEN=your-twilio-auth-token
   TWILIO_PHONE_NUMBER=your-twilio-phone-number
   
   # NextAuth
   NEXTAUTH_URL=http://localhost:3001
   NEXTAUTH_SECRET=your-nextauth-secret-key
   ```

3. **Start the application**:
   ```bash
   npm run dev:stable
   ```

4. **Open your browser**: http://localhost:3001

## 🔧 Detailed Setup

### Google Cloud Console Setup

1. **Go to [Google Cloud Console](https://console.cloud.google.com/)**
2. **Create a new project** or select an existing one
3. **Enable the Google Calendar API**:
   - Go to "APIs & Services" > "Library"
   - Search for "Google Calendar API"
   - Click "Enable"
4. **Create OAuth 2.0 credentials**:
   - Go to "APIs & Services" > "Credentials"
   - Click "Create Credentials" > "OAuth 2.0 Client IDs"
   - Choose "Web application"
   - Add authorized redirect URIs:
     - `http://localhost:3001/api/auth/google/callback` (for development)
     - `https://yourdomain.com/api/auth/google/callback` (for production)
5. **Copy the Client ID and Client Secret** to your `.env.local` file

### Twilio Setup

1. **Sign up for a [Twilio account](https://www.twilio.com/)**
2. **Get your Account SID and Auth Token** from the Twilio Console dashboard
3. **Purchase a phone number**:
   - Go to "Phone Numbers" > "Manage" > "Buy a number"
   - Choose a number that supports voice calls
   - **Important**: Verify the number in "Verified Caller IDs" if using a personal number
4. **Add the Twilio credentials** to your `.env.local` file

### MongoDB Setup

#### Local MongoDB
```bash
# Install MongoDB locally
brew install mongodb-community  # macOS
# or
sudo apt-get install mongodb    # Ubuntu

# Start MongoDB service
brew services start mongodb-community  # macOS
# or
sudo systemctl start mongod            # Ubuntu
```

#### MongoDB Atlas (Cloud)
1. Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a free cluster
3. Get your connection string
4. Update `MONGODB_URI` in your `.env.local`

## 📱 Usage

### User Workflow
1. **Login**: Click "Continue with Google" to authenticate
2. **Set Phone Number**: Enter your phone number with country code (e.g., `+91 9526602414`)
3. **Connect Calendar**: Authorize Google Calendar access
4. **Automatic Reminders**: System will call you for upcoming events

### Dashboard Features
- **Phone Number Status**: Clear display of current phone number
- **Calendar Integration**: Connect and test Google Calendar access
- **Event Display**: View upcoming events in the next 5 minutes
- **System Status**: Real-time monitoring information

## 🔌 API Endpoints

### Authentication
- `GET /api/auth/google` - Get Google OAuth URL
- `GET /api/auth/google/callback` - Handle Google OAuth callback
- `GET /api/auth/me` - Get current user info
- `POST /api/auth/logout` - User logout

### User Management
- `PUT /api/user/phone` - Update user phone number

### Calendar Integration
- `GET /api/calendar/events` - Get upcoming calendar events

## 🏗️ Project Structure

```
next-app/
├── app/                    # Next.js 15 App Router
│   ├── api/               # API routes
│   │   ├── auth/          # Authentication endpoints
│   │   ├── calendar/      # Calendar-related endpoints
│   │   └── user/          # User management endpoints
│   ├── dashboard/         # Main dashboard page
│   └── page.tsx           # Home page
├── components/            # React components
│   ├── Navbar.tsx         # Navigation component
│   └── ProtectedRoute.tsx # Route protection
├── contexts/              # React contexts
│   └── AuthContext.tsx    # Authentication context
├── lib/                   # Utility functions and services
│   ├── api.ts            # API client functions
│   ├── database.ts       # Database connection
│   ├── google-calendar.ts # Google Calendar integration
│   ├── twilio.ts         # Twilio phone call service
│   ├── cron-service.ts   # Scheduled task service
│   └── startup.ts        # Service initialization
├── models/               # Database models
│   └── User.ts           # User schema
└── types/                # TypeScript type definitions
```

## 🔄 System Architecture

### Backend Services
- **Cron Job**: Runs every minute to check for upcoming events
- **Google Calendar API**: Fetches user's calendar events
- **Twilio API**: Makes phone calls for reminders
- **MongoDB**: Stores user data and authentication tokens

### Security Features
- **JWT Authentication**: Secure token-based authentication
- **OAuth 2.0**: Secure Google authentication
- **Token Refresh**: Automatic refresh of expired Google tokens
- **Input Validation**: Server-side validation for all inputs
- **Environment Variables**: Secure configuration management

## 🚀 Deployment

### Production Environment Variables
Update the following for production:
- `GOOGLE_REDIRECT_URI` - Use your production domain
- `NEXTAUTH_URL` - Use your production domain
- `MONGODB_URI` - Use your production MongoDB instance
- `JWT_SECRET` - Use a strong, unique secret

### Recommended Platforms
- **Vercel**: Easy deployment for Next.js applications
- **Railway**: Good for full-stack applications with databases
- **DigitalOcean**: Full control over server configuration

## 🛠️ Troubleshooting

### Common Issues

1. **Google OAuth Error (403: access_denied)**:
   - Add your email as a test user in Google Cloud Console
   - Or publish your app for public access

2. **Google Calendar API Error**:
   - Enable Google Calendar API in Google Cloud Console
   - Wait 2-3 minutes for changes to propagate

3. **Twilio Call Failed**:
   - Verify your Twilio phone number in "Verified Caller IDs"
   - Or purchase a new Twilio phone number
   - Check phone number format (include country code)

4. **Database Connection Error**:
   - Ensure MongoDB is running locally
   - Or check your MongoDB Atlas connection string

5. **Authentication Issues**:
   - Check that all environment variables are set correctly
   - Verify JWT_SECRET is configured
   - Clear browser cookies and try again

### Development Tips
- Use MongoDB Compass to view your database
- Check browser developer tools for network errors
- Monitor server logs for detailed error messages
- Use `npm run dev:stable` for stable development (without Turbopack)

## 📊 Performance & Scalability

- **Efficient Database Queries**: Optimized MongoDB queries
- **Token Caching**: Reduces API calls to Google
- **Background Processing**: Non-blocking cron jobs
- **Error Recovery**: Automatic retry mechanisms
- **Resource Management**: Proper connection pooling

## 🛡️ Security Best Practices

- **Environment Variables**: Sensitive data stored securely
- **JWT Tokens**: Secure session management
- **Input Validation**: All inputs validated server-side
- **HTTPS Ready**: Production-ready security configuration
- **Token Refresh**: Automatic handling of expired tokens

## 📈 Future Enhancements

- **Multiple Calendar Support**: Support for multiple Google accounts
- **Custom Reminder Times**: User-configurable reminder intervals
- **SMS Notifications**: Alternative notification method
- **Event Categories**: Different handling for different event types
- **Analytics Dashboard**: Usage statistics and insights

## 🎉 Success Metrics

- ✅ **Build Success**: Application builds without errors
- ✅ **Type Safety**: Full TypeScript implementation
- ✅ **Modern UI**: Professional, responsive design
- ✅ **Security**: Secure authentication and data handling
- ✅ **Scalability**: Efficient database and API design
- ✅ **Documentation**: Comprehensive setup and usage instructions

## 📞 Support

For issues or questions:
1. Check the console logs for detailed error messages
2. Ensure all environment variables are properly configured
3. Verify all external services (Google, Twilio, MongoDB) are set up correctly
4. Check the troubleshooting section above

---

This project demonstrates a complete full-stack application with modern technologies, proper security practices, and scalable architecture. The integration of Google Calendar with Twilio phone calls provides a unique and valuable service for users who need reliable event reminders.