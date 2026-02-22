# Land Selling Website

A complete land selling platform with three user roles: Admin, Seller, and Buyer.

## Features

### For Buyers
- Browse available land listings
- Search and filter lands by location, price, category
- View detailed land information with images
- Express interest in lands
- Track interested lands

### For Sellers
- Create and manage land listings
- Upload multiple images for each listing
- Track listing status (Pending, Approved, Rejected, Sold)
- View listing statistics (views, interested buyers)

### For Admins
- Dashboard with comprehensive statistics
- Manage users (view, verify, change roles, delete)
- Approve/reject land listings
- Manage all land listings
- Full system control

## Tech Stack

### Frontend
- React 19
- React Router
- Axios for API calls
- Context API for state management
- CSS for styling

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- JWT Authentication
- Multer for file uploads

## Setup Instructions

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (running locally or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to server directory:
   ```bash
   cd server
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file in server directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/land-selling
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   JWT_EXPIRE=7d
   ```

4. Start the backend server:
   ```bash
   npm run dev
   ```

   The backend will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to root directory (if not already there):
   ```bash
   cd ..
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file in root directory (optional):
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

4. Start the frontend development server:
   ```bash
   npm run dev
   ```

   The frontend will run on `http://localhost:5173` (or another port)

## Usage

1. **Register/Login**: Create an account choosing your role (Buyer, Seller, or Admin)

2. **As a Seller**:
   - Go to Dashboard
   - Click "Add New Listing"
   - Fill in land details and upload images
   - Wait for admin approval
   - Manage your listings

3. **As a Buyer**:
   - Browse available lands on the dashboard
   - Use filters to find specific lands
   - Click "Express Interest" on lands you like
   - View your interested lands in "My Interests"

4. **As an Admin**:
   - View dashboard statistics
   - Manage users (Users tab)
   - Approve/reject land listings (Land Listings tab)
   - Monitor system activity

## Project Structure

```
landsrecords/
├── server/                 # Backend
│   ├── models/           # MongoDB schemas
│   ├── routes/           # API routes
│   ├── middleware/      # Auth and upload middleware
│   ├── uploads/         # Uploaded images (created automatically)
│   └── server.js        # Entry point
│
└── src/                  # Frontend
    ├── components/       # React components
    ├── pages/           # Page components
    ├── context/        # React Context (Auth)
    ├── utils/          # Utilities (API config)
    └── App.jsx         # Main app component
```

## Environment Variables

### Backend (.env in server/)
- `PORT`: Server port (default: 5000)
- `MONGODB_URI`: MongoDB connection string
- `JWT_SECRET`: Secret key for JWT tokens
- `JWT_EXPIRE`: Token expiration time

### Frontend (.env in root/)
- `VITE_API_URL`: Backend API URL (default: http://localhost:5000/api)

## Security Notes

- Change `JWT_SECRET` in production
- Use strong passwords
- Store sensitive data in environment variables
- Implement rate limiting in production
- Use HTTPS in production

## License

This project is open source and available for personal and commercial use.
