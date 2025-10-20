# Ecom Clothes - Modern E-commerce Clothing Website

A full-stack e-commerce application built with Flask and React, featuring a modern UI, complete shopping cart functionality, wishlist, reviews, dark mode, and comprehensive admin panel.

> **🚀 NEW!** Check out [MODERN_FEATURES.md](./MODERN_FEATURES.md) for details on all the latest features including dark mode, wishlist, reviews & ratings, toast notifications, skeleton loaders, and more!

## 🚀 Features

### Customer Features
- **🌙 Dark Mode**: Toggle between light and dark themes with persistent preference
- **❤️ Wishlist**: Save favorite products for later with heart icons on product cards
- **⭐ Reviews & Ratings**: Rate and review products, see average ratings
- **🔔 Toast Notifications**: Real-time feedback for all actions
- **Product Browsing**: Browse products with advanced search and filters
- **🏷️ Price Range Filter**: Filter products by minimum and maximum price
- **Product Details**: Detailed product pages with ratings and reviews
- **Shopping Cart**: Add, update, and remove items with real-time updates
- **User Authentication**: Register, login, and logout functionality
- **Checkout Process**: Complete order placement with shipping information
- **📱 Responsive Design**: Mobile-friendly interface with smooth animations

### Admin Features
- **Dashboard**: Overview of products, users, and orders
- **Product Management**: Add, edit, and delete products
- **Order Management**: View and manage customer orders with status tracking
- **User Management**: Manage user accounts and admin privileges
- **Stock Management**: Track and update product inventory

### Technical Features
- **Modern UI**: Clean, responsive design with smooth animations
- **💀 Skeleton Loaders**: Better perceived performance during loading
- **🔍 Debounced Search**: Real-time search with optimized API calls
- **Error Handling**: Comprehensive error handling and validation
- **Security**: Password hashing, input validation, and CSRF protection
- **🔒 Rate Limiting**: Protect against abuse with configurable limits
- **Database**: SQLAlchemy ORM with PostgreSQL/SQLite support
- **Real-time Updates**: Dynamic cart updates and notifications

## 🛠️ Tech Stack

- **Backend**: Flask (Python) with REST API
- **Frontend**: React 18 with Vite
- **Database**: PostgreSQL (production) / SQLite (development)
- **ORM**: SQLAlchemy
- **Authentication**: Flask-Login
- **Rate Limiting**: Flask-Limiter
- **Styling**: Modern CSS with dark mode support
- **API**: RESTful API with CORS support
- **State Management**: React Context API (Theme, Wishlist, Toast)
- **Icons**: Lucide React

## 📋 Prerequisites

- Python 3.8 or higher
- pip (Python package installer)
- Node.js 16+ and npm
- PostgreSQL (optional, SQLite works for development)

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone <repository-url>
cd ecom-clothes
```

### 2. Create Virtual Environment
```bash
python -m venv venv

# On Windows
venv\Scripts\activate

# On macOS/Linux
source venv/bin/activate
```

### 3. Install Backend Dependencies
```bash
pip install -r requirements.txt
```

### 4. Install Frontend Dependencies
```bash
npm install
```

### 5. Environment Configuration
Create a `.env` file in the root directory:
```env
# Flask Configuration
SECRET_KEY=your-secret-key-change-this-in-production
FLASK_ENV=development
FLASK_DEBUG=True

# Database Configuration
# For SQLite (default for development)
DATABASE_URL=sqlite:///ecom_clothes.db

# For PostgreSQL (uncomment and configure if using PostgreSQL)
# DATABASE_URL=postgresql://username:password@localhost:5432/ecom_clothes

# Admin Configuration
ADMIN_USERNAME=admin
ADMIN_EMAIL=admin@ecomclothes.com
ADMIN_PASSWORD=admin123
```

### 6. Initialize Database
```bash
python init_db.py
```

This will:
- Create all database tables
- Create an admin user
- Add sample products

### 7. Run the Application

#### Option A: Quick Start (Recommended)
Use the provided startup scripts:

**Windows:**
```bash
start-dev.bat
```

**macOS/Linux:**
```bash
chmod +x start-dev.sh
./start-dev.sh
```

#### Option B: Manual Start
Start the backend and frontend separately:

**Terminal 1 - Backend:**
```bash
python run.py
```

**Terminal 2 - Frontend:**
```bash
npm run dev
```

### 8. Access the Application
- **React Frontend**: `http://localhost:3000`
- **Flask API**: `http://localhost:5000`

## 🔧 Configuration Options

### Database Configuration

#### SQLite (Default)
```env
DATABASE_URL=sqlite:///ecom_clothes.db
```

#### PostgreSQL
```env
DATABASE_URL=postgresql://username:password@localhost:5432/ecom_clothes
```

### Admin User Configuration
You can customize the admin user credentials in the `.env` file:
```env
ADMIN_USERNAME=your_admin_username
ADMIN_EMAIL=your_admin@email.com
ADMIN_PASSWORD=your_secure_password
```

## 📱 Usage

### For Customers
1. **Browse Products**: Visit the homepage or products page
2. **Search & Filter**: Use the search bar and category filter
3. **View Details**: Click on any product to see details
4. **Add to Cart**: Click "Add to Cart" button
5. **Manage Cart**: Visit cart page to update quantities
6. **Checkout**: Proceed to checkout and enter shipping information
7. **Place Order**: Complete the order process

### For Admins
1. **Login**: Use admin credentials to login
2. **Dashboard**: View overview of products, users, and orders
3. **Manage Products**: Add, edit, or delete products
4. **View Orders**: Check customer orders and details
5. **Manage Users**: View and manage user accounts

## 🗂️ Project Structure

```
ecom-clothes/
├── app/                     # Flask Backend
│   ├── __init__.py          # Flask app initialization
│   ├── models.py            # Database models
│   ├── auth.py              # Authentication routes & API
│   ├── shop.py              # Shopping functionality & API
│   ├── admin.py             # Admin panel routes
│   ├── static/              # Static assets (legacy)
│   └── templates/            # HTML templates (legacy)
├── src/                     # React Frontend
│   ├── components/          # Reusable components
│   │   └── Header.jsx       # Navigation header
│   ├── pages/               # Page components
│   │   ├── Home.jsx         # Homepage
│   │   ├── Products.jsx     # Product listing
│   │   ├── ProductDetail.jsx # Product details
│   │   ├── Cart.jsx         # Shopping cart
│   │   ├── Checkout.jsx     # Checkout
│   │   ├── Login.jsx        # User login
│   │   └── Register.jsx     # User registration
│   ├── services/             # API services
│   │   └── api.js           # API client
│   ├── App.jsx              # Main app component
│   ├── App.css              # App styles
│   ├── index.css            # Global styles
│   └── main.jsx             # App entry point
├── public/                  # Public assets
│   └── placeholder-clothing.svg # Placeholder image
├── init_db.py               # Database initialization
├── run.py                   # Flask entry point
├── package.json             # Node.js dependencies
├── vite.config.js           # Vite configuration
├── requirements.txt         # Python dependencies
├── start-dev.sh             # Development startup (Unix)
├── start-dev.bat            # Development startup (Windows)
├── FRONTEND_README.md       # Frontend documentation
└── README.md               # This file
```

## 🔒 Security Features

- **Password Hashing**: Uses Werkzeug's secure password hashing
- **Input Validation**: Comprehensive validation on all user inputs
- **CSRF Protection**: Built-in CSRF protection for forms
- **SQL Injection Prevention**: Uses SQLAlchemy ORM to prevent SQL injection
- **XSS Protection**: Properly escaped output in templates

## 🎨 Customization

### Styling
The application uses CSS custom properties for easy theming. Main colors can be changed in `app/static/css/style.css`:

```css
:root {
  --brand: #2563eb;           /* Primary brand color */
  --brand-dark: #1d4ed8;     /* Darker brand color */
  --text-primary: #1f2937;    /* Primary text color */
  --text-secondary: #6b7280;  /* Secondary text color */
  --bg-primary: #ffffff;      /* Primary background */
  --bg-secondary: #f9fafb;    /* Secondary background */
}
```

### Adding New Product Categories
Update the category options in:
- `app/templates/products.html` (search filter)
- `app/templates/admin_products.html` (admin form)

## 🐛 Troubleshooting

### Common Issues

1. **Database Connection Error**
   - Check your `DATABASE_URL` in `.env`
   - Ensure PostgreSQL is running (if using PostgreSQL)
   - Verify database credentials

2. **Admin User Not Created**
   - Run `python init_db.py` again
   - Check admin credentials in `.env`

3. **Static Files Not Loading**
   - Ensure `app/static/` directory exists
   - Check file permissions

4. **Port Already in Use**
   - Change the port in `run.py`
   - Kill the process using the port

### Debug Mode
Enable debug mode by setting `FLASK_DEBUG=True` in your `.env` file for detailed error messages.

## 📈 Performance Optimization

- **Database Indexing**: Add indexes on frequently queried columns
- **Image Optimization**: Optimize product images for web
- **Caching**: Implement Redis caching for frequently accessed data
- **CDN**: Use a CDN for static assets in production

## 🚀 Deployment

### Production Checklist
- [ ] Set `FLASK_ENV=production`
- [ ] Use a strong `SECRET_KEY`
- [ ] Configure PostgreSQL database
- [ ] Set up proper logging
- [ ] Configure reverse proxy (nginx)
- [ ] Set up SSL certificates
- [ ] Configure environment variables

### Docker Deployment (Optional)
```dockerfile
FROM python:3.9-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
CMD ["python", "run.py"]
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For support, email support@ecomclothes.com or create an issue in the repository.

---

**Happy Shopping! 🛍️**
