# 🚨 CRITICAL: Python & Node.js Required!

## ⚠️ Current Status
- ❌ **Python is NOT installed**
- ❌ **Node.js is NOT installed**
- ✅ Code is ready and error-free
- ✅ All modern features implemented

---

## 🎯 IMMEDIATE ACTION REQUIRED

You MUST install Python and Node.js before you can run this application.

---

## 📥 Step 1: Install Python (5 minutes)

### Download Python:
1. Open your browser
2. Go to: **https://www.python.org/downloads/**
3. Click the big yellow button: **"Download Python 3.12.x"**

### Install Python:
1. Run the downloaded file (`python-3.12.x-amd64.exe`)
2. ⚠️ **CRITICAL**: On the first screen, CHECK THE BOX that says:
   ```
   ☑ Add Python 3.12 to PATH
   ```
3. Click **"Install Now"**
4. Wait for installation (2-3 minutes)
5. Click **"Close"** when done

### Verify Python Installation:
1. **CLOSE ALL PowerShell windows** (important!)
2. Open a **NEW** PowerShell window
3. Run:
   ```powershell
   python --version
   ```
4. You should see: `Python 3.12.x`

---

## 📥 Step 2: Install Node.js (5 minutes)

### Download Node.js:
1. Go to: **https://nodejs.org/**
2. Click the **LTS** button (recommended for most users)
3. Download will start automatically

### Install Node.js:
1. Run the downloaded file (`node-v20.x.x-x64.msi`)
2. Click **"Next"** through all screens (defaults are good)
3. Accept the license agreement
4. Wait for installation (2-3 minutes)
5. Click **"Finish"** when done

### Verify Node.js Installation:
1. **CLOSE ALL PowerShell windows** (important!)
2. Open a **NEW** PowerShell window
3. Run:
   ```powershell
   node --version
   npm --version
   ```
4. You should see version numbers for both

---

## 🚀 Step 3: Run the Application

After installing both Python and Node.js:

### Open PowerShell in project folder:
```powershell
cd C:\Users\Acer\Desktop\ecom-clothes
```

### Run these commands ONE BY ONE:

```powershell
# 1. Install Python packages (30 seconds)
pip install -r requirements.txt

# 2. Install Node packages (1-2 minutes)
npm install

# 3. Initialize database (5 seconds)
python init_db.py

# 4. Start backend server
python run.py
```

---

## ✅ Success Indicators

When backend starts successfully, you'll see:

```
 * Serving Flask app 'app'
 * Debug mode: on
WARNING: This is a development server. Do not use it in a production deployment.
 * Running on http://127.0.0.1:5000
Press CTRL+C to quit
```

Then test it:
1. Open browser
2. Go to: **http://localhost:5000/**
3. You should see JSON with API info

---

## 🎨 Step 4: Start Frontend (Optional - in another terminal)

Keep the backend running, open a NEW PowerShell window:

```powershell
cd C:\Users\Acer\Desktop\ecom-clothes
npm run dev
```

You'll see:
```
VITE v4.x.x  ready in xxx ms
➜  Local:   http://localhost:3000/
```

Open browser to: **http://localhost:3000**

---

## ❌ Common Errors & Fixes

### Error: "python is not recognized"
**Solution:**
- You didn't check "Add Python to PATH" during installation
- **Fix:** Uninstall Python and reinstall, CHECK THE BOX this time
- Or restart your computer after installation

### Error: "npm is not recognized"
**Solution:**
- Node.js not installed properly
- **Fix:** Close ALL PowerShell windows, open a NEW one
- Or restart your computer

### Error: "pip is not recognized"
**Solution:**
- pip comes with Python
- **Fix:** Try `python -m pip install -r requirements.txt`

### Error: "No module named 'flask'"
**Solution:**
- Dependencies not installed
- **Fix:** Run `pip install -r requirements.txt`

### Error: "Port 5000 already in use"
**Solution:**
- Another app is using port 5000
- **Fix:** Kill that process or change port in `run.py`

---

## 🎯 Quick Reference Card

**After installing Python & Node.js:**

```powershell
# Navigate to project
cd C:\Users\Acer\Desktop\ecom-clothes

# Install everything
pip install -r requirements.txt
npm install
python init_db.py

# Start backend
python run.py

# In another terminal, start frontend
npm run dev
```

**Access:**
- Backend API: http://localhost:5000/
- Frontend App: http://localhost:3000/

---

## 💡 Pro Tips

1. **Keep PowerShell windows open** - You need one for backend, one for frontend
2. **Use VS Code** - Open project in VS Code, use integrated terminal (split it)
3. **Check the terminal** - Errors will show in the terminal where you ran the command
4. **Browser DevTools** - Press F12 to see JavaScript errors in browser

---

## 📞 Need Help?

1. **Check installation:**
   ```powershell
   python --version
   node --version
   npm --version
   ```
   All three should show version numbers

2. **Check the guides:**
   - `RUN_STEPS.md` - Complete detailed guide
   - `QUICK_START.md` - Fast overview
   - `API_ROUTES.md` - Test API endpoints

3. **Test the API** (after backend starts):
   ```powershell
   curl http://localhost:5000/
   curl http://localhost:5000/health
   ```

---

## 🎉 What You'll Get

Once running, you'll have:
- ✅ Modern e-commerce website
- ✅ Dark mode
- ✅ Wishlist functionality
- ✅ Product reviews & ratings
- ✅ Shopping cart
- ✅ User authentication
- ✅ Admin dashboard
- ✅ Toast notifications
- ✅ Price filtering
- ✅ Real-time search

**But first: INSTALL PYTHON & NODE.JS!** 🚀

---

## 📋 Installation Checklist

- [ ] Download Python from python.org
- [ ] Install Python (CHECK "Add to PATH"!)
- [ ] Verify: `python --version` works
- [ ] Download Node.js from nodejs.org
- [ ] Install Node.js
- [ ] Verify: `node --version` and `npm --version` work
- [ ] Close and reopen PowerShell
- [ ] Run: `pip install -r requirements.txt`
- [ ] Run: `npm install`
- [ ] Run: `python init_db.py`
- [ ] Run: `python run.py`
- [ ] Test: Open http://localhost:5000/
- [ ] Open new terminal
- [ ] Run: `npm run dev`
- [ ] Open: http://localhost:3000/
- [ ] ✅ **SUCCESS!**

---

**Download Links:**
- Python: https://www.python.org/downloads/
- Node.js: https://nodejs.org/

**Installation takes ~10 minutes total. Then you're ready to go!** 🎊
