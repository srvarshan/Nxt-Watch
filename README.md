# NxtWatch - Video Streaming Application

This is a React video streaming application built with React, React Router, Styled Components, and Vite.

## Features

- **User Authentication**: Login with JWT tokens (stored in cookies)
- **Dark/Light Theme Toggle**: Switch between dark and light themes
- **Video Categories**:
  - Home: Browse all videos
  - Trending: Watch trending videos
  - Gaming: Watch gaming videos
  - Saved Videos: View your saved videos
- **Video Details**: Watch videos and view detailed information
- **Search Functionality**: Search videos by keyword
- **Save Videos**: Save your favorite videos for later
- **Like/Dislike**: Like or dislike videos
- **Responsive Design**: Works on mobile and desktop

## Project Structure

```
src/
├── components/
│   ├── Navbar/       # Navigation bar component
│   ├── Sidebar/      # Sidebar navigation component
│   └── VideoCard/    # Video card component
├── pages/
│   ├── Login/        # Login page
│   ├── Home/         # Home page with video list
│   ├── Trending/     # Trending videos page
│   ├── Gaming/       # Gaming videos page
│   ├── SavedVideos/  # Saved videos page
│   └── VideoDetails/ # Video detail page
├── context/
│   └── ThemeContext.jsx  # Theme context for state management
├── styles/
├── utils/
├── App.jsx           # Main app component with routing
├── main.jsx          # Entry point
└── index.css         # Global styles
```

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

## Available Scripts

- `npm run dev` - Start the development server
- `npm run build` - Build the project for production
- `npm run preview` - Preview the production build locally

## Login Credentials

The app uses the CCBP API for authentication. You can use these test credentials:
- **Username**: rahul
- **Password**: rahul@2021

## API Endpoints

- `POST /login` - User login
- `GET /videos/all` - Get all videos
- `GET /videos/trending` - Get trending videos
- `GET /videos/gaming` - Get gaming videos
- `GET /videos/:id` - Get video details

## Technologies Used

- **React**: UI library
- **React Router**: Routing and navigation
- **Styled Components**: CSS-in-JS styling
- **Vite**: Building tool
- **JS-Cookie**: Cookie management
- **React Loader Spinner**: Loading animations

## Features Explained

### Theme Context
The theme context manages:
- Dark/Light theme state
- Saved videos list
- Active tab state
- Functions to toggle theme, add/remove videos, and change tabs

### Authentication
Implements JWT-based authentication with the following flow:
1. User logs in with credentials
2. JWT token is received and stored in cookies (30-day expiration)
3. Protected routes check for token and redirect to login if missing
4. Token is sent in Authorization header for API requests

### Video Management
- Videos are fetched from the API and formatted consistently
- Saved videos are stored in the theme context (would use localStorage/database in production)
- Like/Dislike states are managed locally (would be persisted in production)

## Future Improvements

- Implement persistent storage for saved videos and likes
- Add user preferences (resolution, playback speed, etc.)
- Implement video recommendations algorithm
- Add video comments and ratings
- Implement playlist functionality
- Add video history

## License

This project is open source and available under the MIT License.
