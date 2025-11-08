const express = require('express');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// ---- Mock Data ----
const products = [
  { id: 'p1', name: 'Vibe Headphones', price: 1999 },
  { id: 'p2', name: 'Vibe Wireless Mouse', price: 799 },
  { id: 'p3', name: 'Vibe Mechanical Keyboard', price: 3499 },
  { id: 'p4', name: 'Vibe USB-C Cable', price: 299 },
  { id: 'p5', name: 'Vibe 65W Charger', price: 1499 },
  { id: 'p6', name: 'Vibe Backpack', price: 2299 }
];

// In-memory cart: Map<productId, qty>
const cart = new Map();

function buildCartResponse() {
  const items = [];
  let total = 0;
  for (const [productId, qty] of cart.entries()) {
    const prod = products.find(p => p.id === productId);
    if (!prod) continue;
    const lineTotal = prod.price * qty;
    total += lineTotal;
    items.push({ productId, name: prod.name, price: prod.price, qty, lineTotal });
  }
  return { items, total };
}

// --- Routes ---
app.get('/api/products', (req, res) => {
  res.json(products);
});

app.get('/api/cart', (req, res) => {
  res.json(buildCartResponse());
});

// Add or update item qty. Body: { productId, qty }
app.post('/api/cart', (req, res) => {
  try {
    const { productId, qty } = req.body || {};
    if (!productId || typeof qty !== 'number') {
      return res.status(400).json({ error: 'productId and numeric qty are required' });
    }
    const exists = products.find(p => p.id === productId);
    if (!exists) {
      return res.status(404).json({ error: 'Product not found' });
    }
    if (qty <= 0) {
      cart.delete(productId); // treat <=0 as remove
    } else {
      cart.set(productId, qty);
    }
    return res.json(buildCartResponse());
  } catch (e) {
    return res.status(500).json({ error: 'Failed to update cart' });
  }
});

// Remove item by productId
app.delete('/api/cart/:id', (req, res) => {
  try {
    const id = req.params.id;
    cart.delete(id);
    return res.json(buildCartResponse());
  } catch (e) {
    return res.status(500).json({ error: 'Failed to remove item' });
  }
});

// Mock checkout
app.post('/api/checkout', (req, res) => {
  try {
    const snapshot = buildCartResponse();
    const timestamp = new Date().toISOString();
    const receipt = {
      receiptId: 'rcpt_' + Math.random().toString(36).slice(2, 10),
      total: snapshot.total,
      items: snapshot.items,
      timestamp
    };
    cart.clear();
    return res.json(receipt);
  } catch (e) {
    return res.status(500).json({ error: 'Checkout failed' });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`API running on http://localhost:${PORT}`));
