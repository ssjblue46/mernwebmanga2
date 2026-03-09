# MERN PDF Collection Project

A full-stack MERN (MongoDB, Express, React, Node.js) application for PDF collection and management with user authentication, role-based access control, and email verification.

## Project Structure

```
MERN_Project/
├── Backend/          # Express.js backend server
│   ├── models/       # MongoDB models (User, Manga/PDF)
│   ├── uploads/      # PDF upload directory
│   └── server.js     # Main server file
└── app2/             # React frontend application
    ├── public/       # Static assets
    └── src/          # React components and source files
```

## Features

- **User Authentication**: Sign up, login, and email verification with OTP
- **Role-Based Access Control**: Admin, Creator, and Reader roles
- **PDF Management**: Upload, view, and manage PDF files
- **Secure File Storage**: Multer-based file upload system
- **JWT Authentication**: Secure token-based authentication
- **Email Service**: Nodemailer integration for OTP verification

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (running locally or connection string)
- npm or yarn

## Installation

### Backend Setup

1. Navigate to the Backend directory:
```bash
cd Backend
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables (create `.env` file):
```
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/pdfCollection
JWT_SECRET=your_jwt_secret_key
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
```

4. Start the server:
```bash
npm start
# or for development with auto-reload:
npm run dev
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the app2 directory:
```bash
cd app2
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## API Endpoints

### Authentication
- `POST /api/signup` - User registration
- `POST /api/login` - User login
- `POST /api/send-otp` - Send OTP for email verification
- `POST /api/verify-otp` - Verify OTP

### PDF Management
- `POST /api/upload` - Upload PDF file
- `GET /api/pdfs` - Get all PDFs (role-based access)
- `DELETE /api/pdfs/:id` - Delete PDF (admin/creator only)

## Technologies Used

### Backend
- Express.js - Web framework
- MongoDB - Database
- Mongoose - ODM
- JWT - Authentication
- Bcrypt - Password hashing
- Multer - File upload
- Nodemailer - Email service
- CORS - Cross-origin resource sharing

### Frontend
- React - UI library
- React Router - Routing
- Axios - HTTP client

## Development

### Backend Development
```bash
cd Backend
npm run dev
```

### Frontend Development
```bash
cd app2
npm start
```

## Production Build

### Frontend Build
```bash
cd app2
npm run build
```

## License

ISC

## Author

Raj Tamboskar

