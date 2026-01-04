# ShopyCart E-Commerce Store - Complete Setup Guide

## 📦 Project Overview

ShopyCart is a fully functional e-commerce electronics store with two separate but integrated systems:
1. **Customer Portal** - Browse and buy products
2. **Admin Dashboard** - Manage products, track sales, and monitor logins

Both systems share the same database, so changes made by the admin are reflected in real-time for customers.

---

## 🚀 Getting Started

### Step 1: Install Dependencies
```bash
cd "c:\Users\Abhishek\OneDrive\Desktop\EC"
npm install
```

### Step 2: Start the Backend Server
```bash
npm start
```

You should see:
```
✅ Server running at http://localhost:3000
📦 Products API: http://localhost:3000/api/products
👨‍💼 Admin Dashboard: http://localhost:3000/admin.html
```

### Step 3: Open the Store in Browser
- **Customer Store**: Open `index.html` in your browser
- **Admin Panel**: Go to `http://localhost:3000/admin.html`

---

## 🛍️ Customer Portal Features

### File: `index.html`
- Browse products by category (12 categories with 59 products)
- Search functionality
- View product details with stock status
- Add items to cart
- Persistent shopping cart using localStorage
- Login/Logout system

### Key Features:
✅ Product filtering by category
✅ Product search bar
✅ Product details modal with images and descriptions
✅ Add to cart with quantity selection
✅ Cart displays real-time item count
✅ Login required for checkout
✅ Out-of-stock products disabled
✅ Responsive design for mobile

---

## 👨‍💼 Admin Dashboard Features

### Access Point: `http://localhost:3000/admin.html`

**Default Admin Credentials:**
- Email: `admin@gmail.com`
- Password: `admin`

### Admin Features:

#### 1. **Add New Product**
   - Enter product name, price, category, emoji icon, stock quantity, and description
   - Products are immediately available on the store
   - Automatic ID generation

#### 2. **Edit Product**
   - Change product price
   - Update stock quantity
   - Select product from dropdown and update

#### 3. **Delete Product**
   - Remove products from inventory
   - Requires confirmation
   - Product instantly disappears from store

#### 4. **View Statistics**
   - Total number of products
   - User login count
   - Admin login count
   - Track login history with timestamps

#### 5. **Track Login Activity**
   - Monitor how many times users login
   - See admin login attempts
   - Track login timestamps

---

## 📁 Project File Structure

```
EC/
├── index.html              # Customer store homepage
├── cart.html               # Shopping cart page
├── login.html              # User login page
├── admin.html              # Admin login page
├── admin-dashboard.html    # Admin management panel
├── script.js               # Core JavaScript logic (638 lines)
├── styles.css              # Styling (800+ lines)
├── server.js               # Express backend server
├── package.json            # Node.js dependencies
├── products.json           # Product database (59 products)
└── logins.json            # Login tracking & admin credentials
```

---

## 🔄 Database Structure

### products.json
Each product contains:
```json
{
  "id": 1,
  "name": "Product Name",
  "price": 1999.00,
  "category": "airpods",
  "image": "🎧",
  "stock": 15,
  "description": "Product description..."
}
```

**Categories:** airpods, camera, earphones, mobile, mouse, printers, processor, refrigerator, speakers, trimmers, tv, watches

### logins.json
Tracks:
- Total user logins
- Total admin logins
- Login history with timestamps
- Admin credentials

---

## 🔌 API Endpoints

### Public APIs
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get single product
- `POST /api/track-user-login` - Track user login
- `GET /api/login-stats` - Get login statistics

### Admin APIs (Requires Authentication)
- `POST /api/admin/login` - Admin login
- `POST /api/admin/add-product` - Add new product
- `PUT /api/admin/update-price/:id` - Update product price
- `PUT /api/admin/update-stock/:id` - Update stock quantity
- `DELETE /api/admin/delete-product/:id` - Delete product
- `PUT /api/admin/update-credentials` - Change admin credentials

---

## 💾 How Data Persists

### Customer Data (LocalStorage)
- Shopping cart items
- User login status
- Applied discount codes

### Server Data (JSON Files)
- **products.json** - All product information
- **logins.json** - Login statistics and admin credentials

### Why Two Separate Systems?
✅ Admin changes sync instantly to all users
✅ Products fetched from central database
✅ Each customer has independent cart
✅ No interference between systems
✅ Easy to scale

---

## 🛒 Shopping Flow

1. **Browse** - User views products on index.html
2. **Login** - Click "Login" button to authenticate
3. **Select** - Click product to see details
4. **Add to Cart** - Choose quantity and add
5. **Review** - Go to cart.html to review items
6. **Apply Coupon** - Use SAVE10, SAVE20, or FREESHIP
7. **Checkout** - Proceed to checkout (mock payment)

---

## ⚙️ Admin Management Flow

1. **Login** - Go to admin.html, enter credentials
2. **Dashboard** - View statistics and product management
3. **Add Product** - Fill form and create new item
4. **Edit Product** - Select product, change price/stock
5. **Delete Product** - Confirm deletion
6. **Monitor** - Track user and admin logins

---

## 🎯 Product Categories & Count

| Category | Count | Emoji |
|----------|-------|-------|
| Airpods | 9 | 🎧 |
| Camera | 6 | 📷 |
| Earphones | 5 | 🎵 |
| Mobile | 5 | 📱 |
| Mouse | 5 | 🖱 |
| Printers | 4 | 🖨 |
| Processor | 4 | ⚙️ |
| Refrigerator | 4 | 🧊 |
| Speakers | 4 | 🔊 |
| Trimmers | 4 | ✂️ |
| TV | 4 | 📺 |
| Watches | 5 | ⌚ |
| **Total** | **59** | - |

---

## 🔒 Security Notes

- Admin credentials stored in `logins.json`
- Passwords stored in plain text (for demo purposes)
- Cart data stored locally in browser (secure per user)
- In production: Use bcrypt for password hashing, JWT for authentication

---

## 📱 Responsive Design

- Desktop: Full layout with sidebar categories
- Tablet (768px): Adjusted grid layout
- Mobile (600px): Single column layout

---

## 🎨 Features Implemented

✅ **Customer Side:**
- Product catalog with 12 categories
- Search and filter functionality
- Product detail view with images
- Shopping cart with quantity controls
- Cart page with coupon system
- Login/Logout system
- Persistent cart storage
- Out-of-stock handling
- Currency formatting (Rs.)

✅ **Admin Side:**
- Separate admin login
- Dashboard with statistics
- Add products with validation
- Edit product price and stock
- Delete products
- Login tracking (user & admin)
- Real-time updates
- Product management interface

✅ **Technical:**
- Express backend server
- JSON-based database
- CORS enabled for API calls
- Responsive CSS design
- Event-driven architecture
- LocalStorage for persistence
- Modal-based UI patterns

---

## 🐛 Troubleshooting

### Server not starting?
```bash
# Check if port 3000 is already in use
netstat -ano | findstr :3000
```

### Products not loading?
- Check if server is running on port 3000
- Ensure products.json exists in root directory
- Check browser console for CORS errors

### Admin credentials not working?
- Verify email: `admin@gmail.com`
- Verify password: `admin`
- Check logins.json for correct format

### Cart showing wrong prices?
- Ensure products.json has numeric prices
- Clear localStorage in browser and reload

---

## 🚀 Future Enhancements

- Payment gateway integration
- Email notifications
- Order history tracking
- User reviews and ratings
- Product recommendations
- Inventory alerts
- Dashboard analytics
- Multiple admin accounts
- Role-based access control

---

## 📞 Support

For issues or questions, check:
1. Browser console (F12 - Console tab)
2. Server logs (Terminal running npm start)
3. Verify all JSON files are valid
4. Check network tab for API calls

---

**Created:** January 4, 2026
**Version:** 1.0.0
**Status:** Production Ready ✅
