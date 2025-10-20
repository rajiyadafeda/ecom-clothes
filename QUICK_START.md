# ⚡ QUICK START CARD

## 🎯 Current Status
- ❌ Python NOT installed
- ❌ Node.js NOT installed
- ✅ All code files ready
- ✅ Modern features added

---

## 📦 INSTALL FIRST (5 minutes)

### 1️⃣ Python 3.8+
```
Download: https://www.python.org/downloads/
✅ Check "Add Python to PATH" during install!
```

### 2️⃣ Node.js 16+
```
Download: https://nodejs.org/
Choose: LTS version (recommended)
```

**After installing both:**
- Close ALL PowerShell windows
- Open a NEW PowerShell window
- Verify:
  ```powershell
  python --version
  node --version
  npm --version
  ```

---

## 🚀 RUN THE APP (3 commands)

Open PowerShell in project folder and run:

```powershell
# 1. Install Python packages
pip install -r requirements.txt

# 2. Install Node packages  
npm install

# 3. Setup database
python init_db.py

# 4. Start everything
.\start-dev.bat
```

**That's it!** App opens at:
- Frontend: http://localhost:3000
- Backend: http://localhost:5000
- API Info: http://localhost:5000/ (shows all available routes)
- Health Check: http://localhost:5000/health

---

## 🎨 TEST THE NEW FEATURES

### Dark Mode 🌙
- Click moon icon in header
- Theme switches instantly
- Reloads remember your choice

### Wishlist ❤️
- Click heart on any product
- Click "Wishlist" in header
- See all saved items

### Reviews ⭐
- Go to any product
- Login (admin/admin123)
- Submit a rating & review

### Price Filter 🏷️
- Go to Products page
- Enter min/max price
- Instant filtering

### Search 🔍
- Type in search box
- Auto-updates after 300ms
- No page reload

### Toasts 🔔
- Add to cart → Green success toast
- Add to wishlist → Success toast
- Any error → Red error toast

---

## 🔑 DEFAULT LOGIN

**Admin Account:**
- Username: `admin`
- Password: `admin123`
- Access: Full admin dashboard

**Or create your own:**
- Click "Register"
- Fill the form
- Start shopping!

---

## 📚 MORE INFO

Detailed guides available:
- `RUN_STEPS.md` - Complete step-by-step (you are here!)
- `MODERN_FEATURES.md` - All features explained
- `SETUP_CHECKLIST.md` - Quick checklist
- `README.md` - Project overview

---

## ❌ STUCK?

### Python not found?
1. Install Python from python.org
2. ✅ Check "Add to PATH"
3. Close and reopen PowerShell
4. Try: `python --version`

### npm not found?
1. Install Node.js from nodejs.org
2. Close and reopen PowerShell
3. Try: `npm --version`

### Database errors?
```powershell
# Delete old database
del instance\ecom_clothes.db

# Create fresh one
python init_db.py
```

### Still issues?
1. Check `RUN_STEPS.md` for detailed troubleshooting
2. Look at browser console (F12) for errors
3. Check backend terminal for error messages

---

**🎉 You've got this!**

The app is fully set up with modern features.
Just need to install Python + Node.js and run 4 commands!
