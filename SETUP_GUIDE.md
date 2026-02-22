# Setup Guide

Complete step-by-step guide to set up and run the Land Selling Website.

## Prerequisites

1. **Node.js** (v14 or higher)
   - Download from: https://nodejs.org/
   - Verify installation: `node --version`

2. **MongoDB**
   - Option 1: Install MongoDB locally from https://www.mongodb.com/try/download/community
   - Option 2: Use MongoDB Atlas (cloud): https://www.mongodb.com/cloud/atlas

3. **npm** (comes with Node.js)
   - Verify installation: `npm --version`

## Step 1: Clone/Download the Project

If you already have the project, skip to Step 2.

## Step 2: Backend Setup

1. **Navigate to server directory:**
   ```bash
   cd server
   ```

2. **Install backend dependencies:**
   ```bash
   npm install
   ```

3. **Create environment file:**
   
   Create a file named `.env` in the `server` directory with the following content:
   
   ```env
   PORT=5000
   MONGODB_URI=mongodb://localhost:27017/land-selling
   JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345
   JWT_EXPIRE=7d
   ```
   
   **Important:** 
   - If using MongoDB Atlas, replace `MONGODB_URI` with your Atlas connection string
   - Change `JWT_SECRET` to a random strong string for security

4. **Start MongoDB** (if using local MongoDB):
   - Windows: Start MongoDB service or run `mongod`
   - Mac/Linux: Run `sudo systemctl start mongod` or `mongod`

5. **Start the backend server:**
   ```bash
   npm run dev
   ```
   
   You should see:
   ```
   Connected to MongoDB
   Server is running on port 5000
   ```

## Step 3: Frontend Setup

1. **Open a new terminal and navigate to project root:**
   ```bash
   cd ..
   ```

2. **Install frontend dependencies:**
   ```bash
   npm install
   ```

3. **Create environment file (optional):**
   
   Create a file named `.env` in the root directory:
   
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```
   
   This is optional as it's the default value.

4. **Start the frontend development server:**
   ```bash
   npm run dev
   ```
   
   You should see:
   ```
   VITE v7.x.x  ready in xxx ms
   
     ➜  Local:   http://localhost:5173/
     ➜  Network: use --host to expose
   ```

## Step 4: Access the Application

1. **Open your browser** and go to:
   ```
   http://localhost:5173
   ```

2. **Create your first account:**
   - Click "Sign Up"
   - Choose a role: **Admin**, **Seller**, or **Buyer**
   - Fill in your details and create account

3. **Login** with your credentials

## Step 5: Test the Application

### As Admin:
1. Login with an admin account
2. Go to Dashboard
3. View statistics
4. Manage users (Users tab)
5. Approve/reject land listings (Land Listings tab)

### As Seller:
1. Login with a seller account
2. Go to Dashboard
3. Click "Add New Listing"
4. Fill in land details and upload images
5. Submit for admin approval
6. View your listings status

### As Buyer:
1. Login with a buyer account
2. Browse available lands on Dashboard
3. Use filters to search
4. Click "Express Interest" on lands you like
5. View your interested lands in "My Interests"

## Troubleshooting

### Backend Issues:

1. **MongoDB Connection Error:**
   - Make sure MongoDB is running
   - Check your `MONGODB_URI` in `.env` file
   - For MongoDB Atlas, ensure your IP is whitelisted

2. **Port Already in Use:**
   - Change `PORT` in `.env` file to a different port (e.g., 5001)

3. **Module Not Found:**
   - Delete `node_modules` folder and `package-lock.json`
   - Run `npm install` again

### Frontend Issues:

1. **Cannot Connect to Backend:**
   - Make sure backend is running on port 5000
   - Check `VITE_API_URL` in `.env` file
   - Check browser console for CORS errors

2. **Authentication Not Working:**
   - Check if JWT_SECRET is set in backend `.env`
   - Clear browser localStorage and try again

## Production Deployment

For production deployment:

1. **Backend:**
   - Change `JWT_SECRET` to a strong random string
   - Set `NODE_ENV=production`
   - Use a production MongoDB instance
   - Use a process manager like PM2

2. **Frontend:**
   - Build: `npm run build`
   - Deploy `dist` folder to hosting service
   - Update `VITE_API_URL` to production API URL

## Support

If you encounter any issues:
1. Check the error messages in terminal
2. Check browser console for frontend errors
3. Verify all environment variables are set correctly
4. Ensure MongoDB is running and accessible

