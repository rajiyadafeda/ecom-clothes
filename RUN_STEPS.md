# 🚀 Complete Step-by-Step Setup Guide

## Current Status
✅ Modern features added to the codebase  
❌ Python not installed  
❌ Node.js not installed  

## 📋 Prerequisites Installation

### Step 1: Install Python 3.8+

1. **Download Python:**
   - Go to: https://www.python.org/downloads/
   - Click "Download Python 3.12.x" (or latest version)

2. **Install Python:**
   - Run the downloaded installer
   - ⚠️ **IMPORTANT**: Check ✅ "Add Python to PATH" at the bottom of the installer
   - Click "Install Now"
   - Wait for installation to complete
   - Click "Close"

3. **Verify Installation:**
   - Open a NEW PowerShell window (important - the current one won't see Python)
   - Run:
     ```powershell
     python --version
     ```
   - You should see: `Python 3.12.x` (or your installed version)

### Step 2: Install Node.js 16+

1. **Download Node.js:**
   - Go to: https://nodejs.org/
   - Download the "LTS" (Long Term Support) version
   - Recommended: Node.js 20.x LTS

2. **Install Node.js:**
   - Run the downloaded installer
   - Click "Next" through all prompts (default settings are fine)
   - It will automatically add Node.js to PATH
   - Wait for installation to complete
   - Click "Finish"

3. **Verify Installation:**
   - Open a NEW PowerShell window
   - Run:
     ```powershell
     node --version
     npm --version
     ```
   - You should see version numbers for both

---

## 🎯 Running the Application

### Quick Start (After Installing Python & Node.js)

1. **Open PowerShell in the project directory:**
   ```powershell
   cd C:\Users\Acer\Desktop\ecom-clothes
   ```

2. **Install Backend Dependencies:**
   ```powershell
   pip install -r requirements.txt
   ```
   This installs Flask, SQLAlchemy, Flask-Login, Flask-CORS, Flask-Limiter, and other Python packages.

3. **Install Frontend Dependencies:**
   ```powershell
   npm install
   ```
   This installs React, Vite, React Router, Axios, and other JavaScript packages.

4. **Initialize the Database:**
   ```powershell
   python init_db.py
   ```
   This creates:
   - All database tables (users, products, orders, reviews, wishlists)
   - An admin user (username: admin, password: admin123)
   - Sample products

5. **Start the Application:**
   ```powershell
   .\start-dev.bat
   ```
   This will:
   - Start the Flask backend on port 5000
   - Start the React frontend on port 3000
   - Open two terminal windows (one for each)

6. **Access the Application:**
   - **Frontend (Main Site)**: http://localhost:3000
   - **Backend API**: http://localhost:5000

---

## 🔧 Alternative: Manual Start (If start-dev.bat doesn't work)

### Option A: Two PowerShell Windows

**Window 1 - Backend:**
```powershell
cd C:\Users\Acer\Desktop\ecom-clothes
python run.py
```
Keep this window open. You should see:
```
* Running on http://127.0.0.1:5000
* Debug mode: on
```

**Window 2 - Frontend:**
```powershell
cd C:\Users\Acer\Desktop\ecom-clothes
npm run dev
```
Keep this window open. You should see:
```
VITE v4.x.x  ready in xxx ms
➜  Local:   http://localhost:3000/
```

### Option B: VS Code Integrated Terminal

1. Open VS Code in the project folder
2. Open Terminal (View → Terminal or Ctrl+`)
3. Split terminal (click the split icon)
4. In left terminal: `python run.py`
5. In right terminal: `npm run dev`

---

## 🎨 Testing the Modern Features

Once the app is running at http://localhost:3000:

### 1. Test Dark Mode (No Login Required)
1. Look for the moon icon (🌙) in the header
2. Click it to switch to dark mode
3. Click again (now a sun icon ☀️) to switch back
4. Reload the page - your theme choice should be remembered

### 2. Test Wishlist (No Login Required)
1. Go to "Products" page
2. Hover over any product card
3. Click the heart icon (❤️) in the top-right corner of the product
4. Click "Wishlist" in the header
5. Your saved product should appear
6. Click the trash icon to remove it

### 3. Test Toast Notifications (No Login Required)
1. Add a product to cart
2. You should see a green toast notification: "Added to cart!"
3. Add a product to wishlist
4. You should see a success toast
5. All toasts auto-dismiss after 3 seconds

### 4. Test Price Filter (No Login Required)
1. Go to "Products" page
2. In the "Price Range" section, enter:
   - Min: 500
   - Max: 2000
3. Products should filter instantly (no reload)
4. Clear the filters to see all products again

### 5. Test Skeleton Loaders (No Login Required)
1. Go to "Products" page
2. Refresh the page (F5 or Ctrl+R)
3. While products load, you should see animated skeleton cards
4. They have a shimmer effect (moving gradient)

### 6. Test Search (No Login Required)
1. In the search box on Products page, type: "hoodie"
2. Results update automatically after you stop typing (300ms delay)
3. Try different search terms
4. Combine with category filter

### 7. Test Reviews & Ratings (Login Required)

**First, create an account or use admin:**
- **Admin Login**: username: `admin`, password: `admin123`
- **Or Register**: Click "Register" and create a new account

**Then test reviews:**
1. Go to any product detail page
2. Scroll to the "Reviews" section
3. Select a star rating (1-5 stars)
4. Type a comment (optional)
5. Click "Submit Review"
6. Your review should appear immediately
7. You'll see the average rating update

---

## 📁 Project Structure

```
ecom-clothes/
├── 🐍 Backend (Flask/Python)
│   ├── app/
│   │   ├── __init__.py       # App setup, blueprints, rate limiter
│   │   ├── models.py         # Database models (User, Product, Review, Wishlist, Order)
│   │   ├── auth.py           # Login, register, logout
│   │   ├── shop.py           # Products, cart, checkout
│   │   ├── admin.py          # Admin dashboard
│   │   ├── features.py       # 🆕 Wishlist & Reviews API
│   │   └── upload.py         # Image uploads
│   ├── run.py                # Flask entry point
│   ├── init_db.py            # Database initialization
│   └── requirements.txt      # Python dependencies
│
├── ⚛️ Frontend (React/Vite)
│   ├── src/
│   │   ├── contexts/         # 🆕 React Context providers
│   │   │   ├── ThemeContext.jsx      # Dark mode
│   │   │   ├── WishlistContext.jsx   # Wishlist state
│   │   │   └── ToastContext.jsx      # Notifications
│   │   ├── components/       # Reusable components
│   │   │   ├── Header.jsx            # Navigation (updated)
│   │   │   ├── Toast.jsx             # 🆕 Toast notifications
│   │   │   ├── SkeletonLoader.jsx    # 🆕 Loading skeletons
│   │   │   └── PriceFilter.jsx       # 🆕 Price filter
│   │   ├── pages/            # Page components
│   │   │   ├── Home.jsx
│   │   │   ├── Products.jsx          # Enhanced with filters
│   │   │   ├── ProductDetail.jsx
│   │   │   ├── Wishlist.jsx          # 🆕 Wishlist page
│   │   │   ├── Cart.jsx
│   │   │   ├── Checkout.jsx
│   │   │   ├── Login.jsx
│   │   │   └── Register.jsx
│   │   ├── services/
│   │   │   └── api.js        # API client
│   │   ├── App.jsx           # Main app (updated)
│   │   ├── App.css           # Styles (dark mode added)
│   │   └── main.jsx          # Entry point
│   ├── package.json          # Node dependencies
│   └── vite.config.js        # Vite config
│
└── 📚 Documentation
    ├── README.md              # Main documentation
    ├── MODERN_FEATURES.md     # 🆕 Feature guide (200+ lines)
    ├── SETUP_CHECKLIST.md     # 🆕 Quick setup checklist
    └── RUN_STEPS.md           # 🆕 This file!
```

---

## 🔑 Default Admin Login

- **URL**: http://localhost:3000/login
- **Username**: `admin`
- **Password**: `admin123`

**Admin can:**
- Access admin dashboard at `/admin`
- Manage products, orders, and users
- View all orders and statistics

---

## ❓ Troubleshooting

### Problem: "python is not recognized"
**Solution:**
1. Make sure you installed Python with "Add to PATH" checked
2. Close ALL PowerShell windows and open a NEW one
3. If still not working, restart your computer
4. Verify: `python --version`

### Problem: "npm is not recognized"
**Solution:**
1. Make sure you installed Node.js
2. Close ALL PowerShell windows and open a NEW one
3. If still not working, restart your computer
4. Verify: `npm --version`

### Problem: "pip is not recognized"
**Solution:**
1. Pip comes with Python
2. Try: `python -m pip --version`
3. If that works, use `python -m pip install -r requirements.txt`

### Problem: "Port 5000 is already in use"
**Solution:**
1. Stop any other Flask apps running
2. Or change the port in `run.py`:
   ```python
   app.run(debug=True, port=5001)  # Use 5001 instead
   ```
3. Update Vite proxy in `vite.config.js` accordingly

### Problem: "Port 3000 is already in use"
**Solution:**
1. Vite will automatically suggest port 3001
2. Type `y` to use the alternative port
3. Or stop other apps using port 3000

### Problem: Database errors when running init_db.py
**Solution:**
1. Delete the old database: `del instance\ecom_clothes.db` (if using SQLite)
2. Run `python init_db.py` again
3. This creates fresh tables with all new features

### Problem: Frontend shows "Failed to fetch"
**Solution:**
1. Make sure backend is running on port 5000
2. Check backend terminal for errors
3. Try accessing: http://localhost:5000/api/products
4. Should see JSON response

### Problem: Dark mode not working
**Solution:**
1. Open browser DevTools (F12)
2. Go to Console tab
3. Check for JavaScript errors
4. Try clearing browser cache (Ctrl+Shift+Delete)

### Problem: Toast notifications not appearing
**Solution:**
1. Open browser DevTools (F12)
2. Check Console for errors
3. Verify all context providers are in App.jsx
4. Check z-index isn't being overridden

---

## 🎯 Quick Commands Reference

```powershell
# Navigate to project
cd C:\Users\Acer\Desktop\ecom-clothes

# Install dependencies (first time only)
pip install -r requirements.txt
npm install

# Initialize database (first time only)
python init_db.py

# Start everything (easiest)
.\start-dev.bat

# OR start manually (two terminals)
# Terminal 1:
python run.py

# Terminal 2:
npm run dev

# Check if running
# Backend: http://localhost:5000
# Frontend: http://localhost:3000
```

---

## 📱 What You'll See

### Homepage (http://localhost:3000)
- Hero section with call-to-action
- Featured products grid
- Dark mode toggle in header
- Wishlist icon with counter
- Cart icon with counter

### Products Page
- Search bar with real-time search
- Category filter dropdown
- Price range filter (min/max)
- Product grid with:
  - Heart icon for wishlist
  - Stock indicator
  - Hover effects
- Skeleton loaders while loading

### Product Detail Page
- Large product image
- Price and stock info
- Add to cart button
- Reviews section with:
  - Star ratings
  - Review comments
  - Submit review form (if logged in)

### Wishlist Page
- All saved products
- One-click add to cart
- Remove button
- Empty state if no items

### Dark Mode
- Click moon/sun icon
- Entire app switches theme
- Preference saved locally

---

## 🚀 You're All Set!

After following these steps, you'll have a fully functional modern e-commerce site with:

✅ Dark mode  
✅ Wishlist functionality  
✅ Product reviews & ratings  
✅ Toast notifications  
✅ Price filtering  
✅ Real-time search  
✅ Skeleton loaders  
✅ Smooth animations  
✅ Admin dashboard  
✅ Complete shopping cart  
✅ Checkout system  

**Enjoy your modern e-commerce application!** 🎉

---

**Need more help?** Check:
- `MODERN_FEATURES.md` - Complete feature documentation
- `SETUP_CHECKLIST.md` - Quick checklist
- `README.md` - General project info
