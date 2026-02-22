# Land Selling Website - Backend

This is the backend API for the Land Selling website.

## Features

- User authentication (JWT)
- Role-based access control (Admin, Seller, Buyer)
- Land listing management
- Image upload functionality
- Admin dashboard and user management
- Express interest functionality for buyers

## Setup Instructions

1. **Install Dependencies**
   ```bash
   cd server
   npm install
   ```

2. **Configure Environment Variables**
   
   Create a `.env` file in the `server` directory:
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/land-selling
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
   JWT_EXPIRE=7d
   ```

3. **Start MongoDB**
   
   Make sure MongoDB is running on your system. If not installed, download from [mongodb.com](https://www.mongodb.com/try/download/community)

4. **Run the Server**
   ```bash
   # Development mode (with nodemon)
   npm run dev
   
   # Production mode
   npm start
   ```

The server will start on `http://localhost:5000`

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (Protected)

### Lands
- `GET /api/lands` - Get all lands (with filters)
- `GET /api/lands/:id` - Get single land
- `POST /api/lands` - Create land listing (Seller/Admin)
- `PUT /api/lands/:id` - Update land listing (Owner/Admin)
- `DELETE /api/lands/:id` - Delete land listing (Owner/Admin)
- `POST /api/lands/:id/interest` - Express interest (Buyer)

### Users
- `GET /api/users/profile` - Get user profile (Protected)
- `PUT /api/users/profile` - Update user profile (Protected)
- `GET /api/users/my-listings` - Get seller's listings (Seller)
- `GET /api/users/my-interests` - Get buyer's interests (Buyer)

### Admin
- `GET /api/admin/dashboard` - Get dashboard stats (Admin)
- `GET /api/admin/users` - Get all users (Admin)
- `PUT /api/admin/users/:id` - Update user (Admin)
- `DELETE /api/admin/users/:id` - Delete user (Admin)
- `GET /api/admin/lands` - Get all lands (Admin)
- `PUT /api/admin/lands/:id/status` - Update land status (Admin)
- `DELETE /api/admin/lands/:id` - Delete land (Admin)

## Technologies Used

- Node.js
- Express.js
- MongoDB with Mongoose
- JWT for authentication
- Multer for file uploads
- bcryptjs for password hashing

