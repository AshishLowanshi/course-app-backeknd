# ⚠️ MongoDB Connection Issue - Quick Fix

## 🔴 Current Issue
The backend server is trying to connect to MongoDB but can't find it running on your system.

**Error:** `connect ECONNREFUSED 127.0.0.1:27017`

---

## ✅ Solution Options

### **Option 1: Use MongoDB Atlas (Recommended - Free & Easy)**

MongoDB Atlas is a free cloud database - no installation needed!

1. **Create Free Account:**
   - Go to: https://www.mongodb.com/cloud/atlas/register
   - Sign up (it's free!)

2. **Create a Cluster:**
   - Click "Build a Database"
   - Choose "FREE" tier (M0)
   - Select a region close to you
   - Click "Create"

3. **Get Connection String:**
   - Click "Connect" on your cluster
   - Choose "Connect your application"
   - Copy the connection string (looks like):
     ```
     mongodb+srv://username:<password>@cluster0.xxxxx.mongodb.net/
     ```

4. **Update Backend .env File:**
   - Open: `d:\New folder\app\backend\.env`
   - Replace the MONGODB_URI line with:
     ```
     MONGODB_URI=mongodb+srv://your-username:your-password@cluster0.xxxxx.mongodb.net/course-app?retryWrites=true&w=majority
     ```
   - Replace `your-username` and `your-password` with your actual credentials

5. **Restart Backend:**
   - The server will auto-restart when you save .env
   - You should see: "✅ MongoDB Connected"

---

### **Option 2: Install MongoDB Locally**

#### **For Windows:**

1. **Download MongoDB:**
   - Go to: https://www.mongodb.com/try/download/community
   - Download Windows version
   - Run installer (choose "Complete" installation)

2. **Start MongoDB:**
   ```powershell
   # Option A: Start as Windows Service
   net start MongoDB
   
   # Option B: Run manually
   "C:\Program Files\MongoDB\Server\7.0\bin\mongod.exe" --dbpath C:\data\db
   ```

3. **Create Data Directory** (if needed):
   ```powershell
   mkdir C:\data\db
   ```

4. **Restart Backend:**
   - Server should now connect successfully

---

### **Option 3: Quick Test Without MongoDB (Temporary)**

For quick testing, you can modify the backend to work without MongoDB:

1. **Comment out MongoDB connection** in `backend/src/server.ts`:
   ```typescript
   // Comment this line:
   // connectDB();
   ```

2. **Use in-memory data** instead of database

**Note:** This is only for testing - you'll lose data on restart!

---

## 🚀 Recommended: MongoDB Atlas Setup (Step-by-Step)

### **Step 1: Sign Up**
1. Visit: https://www.mongodb.com/cloud/atlas/register
2. Sign up with email or Google
3. Verify your email

### **Step 2: Create Cluster**
1. Click "Build a Database"
2. Choose **"M0 FREE"** tier
3. Select **AWS** or **Google Cloud**
4. Choose region: **Mumbai (ap-south-1)** or closest to you
5. Cluster Name: `Cluster0` (default is fine)
6. Click **"Create"**
7. Wait 3-5 minutes for cluster creation

### **Step 3: Create Database User**
1. You'll see "Security Quickstart"
2. Create username: `courseapp`
3. Create password: `courseapp123` (or your choice)
4. Click "Create User"

### **Step 4: Add IP Address**
1. Click "Add My Current IP Address"
2. Or add `0.0.0.0/0` to allow from anywhere (for development)
3. Click "Finish and Close"

### **Step 5: Get Connection String**
1. Click "Connect" button on your cluster
2. Choose "Drivers"
3. Select: **Node.js** and version **5.5 or later**
4. Copy the connection string:
   ```
   mongodb+srv://courseapp:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

### **Step 6: Update .env File**

Open `backend\.env` and update:

```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb+srv://courseapp:courseapp123@cluster0.xxxxx.mongodb.net/course-app?retryWrites=true&w=majority
JWT_SECRET=course-app-secret-key-2024-change-in-production
JWT_EXPIRE=7d
CORS_ORIGIN=http://localhost:4200
```

**Important:** Replace:
- `courseapp123` with your actual password
- `cluster0.xxxxx.mongodb.net` with your actual cluster URL

### **Step 7: Save and Test**

1. Save the `.env` file
2. Backend will auto-restart
3. You should see:
   ```
   ✅ MongoDB Connected: cluster0-shard-00-00.xxxxx.mongodb.net
   📊 Database: course-app
   🚀 Server is running on port 3000
   ```

---

## ✅ Verify Connection

Once MongoDB is connected, test:

```powershell
# Test health endpoint
curl http://localhost:3000/health

# Should return:
# {
#   "success": true,
#   "message": "Server is running",
#   "timestamp": "2025-12-11T..."
# }
```

---

## 🎯 Current Status

- ✅ Backend code is ready
- ✅ Frontend is configured
- ❌ MongoDB connection needed
- ⏳ Waiting for MongoDB setup

---

## 📞 Quick Help

**If you see this error:**
```
MongooseServerSelectionError: connect ECONNREFUSED
```
**Solution:** MongoDB is not running - use MongoDB Atlas (Option 1)

**If you see this error:**
```
MongooseServerSelectionError: bad auth
```
**Solution:** Check username/password in connection string

**If you see this error:**
```
MongooseServerSelectionError: Could not connect to any servers
```
**Solution:** Check if IP address is whitelisted in MongoDB Atlas

---

## ⚡ Fastest Solution

**Use MongoDB Atlas** - It takes only 5 minutes:
1. Sign up → 1 min
2. Create cluster → 3 min  
3. Get connection string → 30 sec
4. Update .env → 30 sec
5. ✅ Done!

---

**Once MongoDB is connected, your backend API will be fully functional!** 🚀
