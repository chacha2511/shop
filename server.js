const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname)));

// File paths
const productsFile = path.join(__dirname, 'products.json');
const loginsFile = path.join(__dirname, 'logins.json');

// Helper functions
function readProducts() {
    try {
        const data = fs.readFileSync(productsFile, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        console.error('Error reading products:', err);
        return [];
    }
}

function writeProducts(products) {
    try {
        fs.writeFileSync(productsFile, JSON.stringify(products, null, 4), 'utf8');
        return true;
    } catch (err) {
        console.error('Error writing products:', err);
        return false;
    }
}

function readLogins() {
    try {
        const data = fs.readFileSync(loginsFile, 'utf8');
        return JSON.parse(data);
    } catch (err) {
        console.error('Error reading logins:', err);
        return { userLogins: 0, adminLogins: 0, loginHistory: [], adminCredentials: { email: 'admin@gmail.com', password: 'admin' } };
    }
}

function writeLogins(logins) {
    try {
        fs.writeFileSync(loginsFile, JSON.stringify(logins, null, 4), 'utf8');
        return true;
    } catch (err) {
        console.error('Error writing logins:', err);
        return false;
    }
}

// ==================== PUBLIC ROUTES ====================

// Get all products
app.get('/api/products', (req, res) => {
    const products = readProducts();
    res.json(products);
});

// Get single product by ID
app.get('/api/products/:id', (req, res) => {
    const products = readProducts();
    const product = products.find(p => p.id === parseInt(req.params.id));
    if (product) {
        res.json(product);
    } else {
        res.status(404).json({ error: 'Product not found' });
    }
});

// Track user login
app.post('/api/track-user-login', (req, res) => {
    const logins = readLogins();
    logins.userLogins += 1;
    logins.loginHistory.push({
        type: 'user',
        timestamp: new Date().toISOString()
    });
    writeLogins(logins);
    res.json({ success: true, totalUserLogins: logins.userLogins });
});

// Get login statistics
app.get('/api/login-stats', (req, res) => {
    const logins = readLogins();
    res.json({
        userLogins: logins.userLogins,
        adminLogins: logins.adminLogins,
        totalLogins: logins.userLogins + logins.adminLogins,
        loginHistory: logins.loginHistory
    });
});

// ==================== ADMIN ROUTES ====================

// Admin login
app.post('/api/admin/login', (req, res) => {
    const { email, password } = req.body;
    const logins = readLogins();
    
    if (email === logins.adminCredentials.email && password === logins.adminCredentials.password) {
        logins.adminLogins += 1;
        logins.loginHistory.push({
            type: 'admin',
            timestamp: new Date().toISOString(),
            email: email
        });
        writeLogins(logins);
        res.json({ success: true, message: 'Admin login successful' });
    } else {
        res.status(401).json({ success: false, message: 'Invalid credentials' });
    }
});

// Add new product
app.post('/api/admin/add-product', (req, res) => {
    const { name, price, category, image, stock, description } = req.body;
    
    if (!name || !price || !category || !image || stock === undefined || !description) {
        return res.status(400).json({ error: 'Missing required fields' });
    }
    
    const products = readProducts();
    const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
    
    const newProduct = {
        id: newId,
        name,
        price: parseFloat(price),
        category,
        image,
        stock: parseInt(stock),
        description
    };
    
    products.push(newProduct);
    
    if (writeProducts(products)) {
        res.json({ success: true, message: 'Product added successfully', product: newProduct });
    } else {
        res.status(500).json({ error: 'Failed to add product' });
    }
});

// Update product price
app.put('/api/admin/update-price/:id', (req, res) => {
    const { price } = req.body;
    const productId = parseInt(req.params.id);
    
    if (price === undefined) {
        return res.status(400).json({ error: 'Price is required' });
    }
    
    const products = readProducts();
    const product = products.find(p => p.id === productId);
    
    if (!product) {
        return res.status(404).json({ error: 'Product not found' });
    }
    
    product.price = parseFloat(price);
    
    if (writeProducts(products)) {
        res.json({ success: true, message: 'Price updated successfully', product });
    } else {
        res.status(500).json({ error: 'Failed to update price' });
    }
});

// Update product stock
app.put('/api/admin/update-stock/:id', (req, res) => {
    const { stock } = req.body;
    const productId = parseInt(req.params.id);
    
    if (stock === undefined) {
        return res.status(400).json({ error: 'Stock is required' });
    }
    
    const products = readProducts();
    const product = products.find(p => p.id === productId);
    
    if (!product) {
        return res.status(404).json({ error: 'Product not found' });
    }
    
    product.stock = parseInt(stock);
    
    if (writeProducts(products)) {
        res.json({ success: true, message: 'Stock updated successfully', product });
    } else {
        res.status(500).json({ error: 'Failed to update stock' });
    }
});

// Delete product
app.delete('/api/admin/delete-product/:id', (req, res) => {
    const productId = parseInt(req.params.id);
    let products = readProducts();
    const initialLength = products.length;
    
    products = products.filter(p => p.id !== productId);
    
    if (products.length === initialLength) {
        return res.status(404).json({ error: 'Product not found' });
    }
    
    if (writeProducts(products)) {
        res.json({ success: true, message: 'Product deleted successfully' });
    } else {
        res.status(500).json({ error: 'Failed to delete product' });
    }
});

// Update admin credentials
app.put('/api/admin/update-credentials', (req, res) => {
    const { currentEmail, currentPassword, newEmail, newPassword } = req.body;
    const logins = readLogins();
    
    if (currentEmail === logins.adminCredentials.email && currentPassword === logins.adminCredentials.password) {
        logins.adminCredentials.email = newEmail || currentEmail;
        logins.adminCredentials.password = newPassword || currentPassword;
        
        if (writeLogins(logins)) {
            res.json({ success: true, message: 'Credentials updated successfully' });
        } else {
            res.status(500).json({ error: 'Failed to update credentials' });
        }
    } else {
        res.status(401).json({ error: 'Invalid current credentials' });
    }
});

// Start server
app.listen(PORT, () => {
    console.log(`✅ Server running at http://localhost:${PORT}`);
    console.log(`📦 Products API: http://localhost:${PORT}/api/products`);
    console.log(`👨‍💼 Admin Dashboard: http://localhost:${PORT}/admin.html`);
});
