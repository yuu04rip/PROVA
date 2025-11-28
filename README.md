# 🏦 Banking App

A modern banking application built with React and Node.js, featuring Google OAuth authentication.

## 📋 Features

- **Google OAuth Login** - Secure authentication with Google accounts
- **Modern UI** - Clean and responsive design
- **Dashboard** - View account balance and recent transactions
- **Quick Actions** - Transfer money, view history, manage cards, and more

## 🛠️ Tech Stack

### Frontend
- React 19
- Axios for API calls
- @react-oauth/google for Google authentication
- CSS3 with CSS Variables for theming

### Backend
- Node.js with Express 5
- JSON Web Tokens (JWT) for session management
- Google Auth Library for token verification
- CORS enabled for cross-origin requests

## 🚀 Getting Started

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn
- Google OAuth Client ID (from [Google Cloud Console](https://console.cloud.google.com/))

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd banking-site
   ```

2. **Install all dependencies**
   ```bash
   npm run install:all
   ```

   Or install manually:
   ```bash
   # Root dependencies
   npm install

   # Backend dependencies
   cd backend
   npm install

   # Frontend dependencies
   cd ../frontend
   npm install
   ```

3. **Configure environment variables**

   Backend (`backend/.env`):
   ```env
   PORT=5000
   NODE_ENV=development
   FRONTEND_URL=http://localhost:3000
   GOOGLE_CLIENT_ID=your_google_client_id_here
   JWT_SECRET=your_secure_jwt_secret_here_minimum_32_characters  # REQUIRED
   ```

   > ⚠️ **Important**: The `JWT_SECRET` environment variable is required. The application will not start without it.

   Frontend (`frontend/.env`):
   ```env
   REACT_APP_API_URL=http://localhost:5000
   REACT_APP_GOOGLE_CLIENT_ID=your_google_client_id_here
   ```

### Running the Application

1. **Start the backend server**
   ```bash
   npm run start:backend
   ```
   The backend will be available at `http://localhost:5000`

2. **Start the frontend** (in a new terminal)
   ```bash
   npm run start:frontend
   ```
   The frontend will be available at `http://localhost:3000`

## 📁 Project Structure

```
banking-site/
├── backend/
│   ├── models/
│   │   └── User.js          # User model
│   ├── routes/
│   │   └── authRoutes.js    # Authentication routes
│   ├── server.js            # Express server
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── App.js           # Main application component
│   │   ├── App.css          # Application styles
│   │   ├── index.js         # Entry point
│   │   └── index.css        # Base styles
│   ├── package.json
│   └── .env.example
├── package.json             # Root package.json
├── .gitignore
└── README.md
```

## 🔒 API Endpoints

### Authentication

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/google-login` | Login with Google OAuth token |
| GET | `/api/auth/verify` | Verify JWT token |

### Health Check

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/health` | Server health check |
| GET | `/` | Backend status |

## 🔧 Configuration

### Google OAuth Setup

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Navigate to "APIs & Services" > "Credentials"
4. Create an OAuth 2.0 Client ID
5. Add authorized JavaScript origins:
   - `http://localhost:3000` (development)
   - Your production URL
6. Add authorized redirect URIs as needed
7. Copy the Client ID to your `.env` files

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the ISC License.

## 🙏 Acknowledgments

- Google OAuth for secure authentication
- React team for the amazing framework
- Express.js for the robust backend framework
