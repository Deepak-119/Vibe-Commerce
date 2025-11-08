import { useEffect, useState } from "react";
import ProductsGrid from "./components/ProductsGrid";
import Cart from "./components/Cart";
import ReceiptModal from "./components/ReceiptModal";
import { fetchCart, checkout } from "./api";
import "./index.css";

export default function App() {
  const [cart, setCart] = useState({ items: [], total: 0 });
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [receipt, setReceipt] = useState(null);

  // Fetch current cart on load
  useEffect(() => {
    (async () => {
      const data = await fetchCart();
      setCart(data);
    })();
  }, []);

  // Handle checkout
  const handleCheckout = async () => {
    if (!cart.items.length) return alert("Cart is empty!");
    if (!name || !email) return alert("Please enter name and email!");

    const rc = await checkout();
    setReceipt(rc);
    setCart({ items: [], total: 0 });
    setName("");
    setEmail("");
  };

  return (
    <div className="container">
      <header className="header">
        <h2>Vibe Commerce</h2>
        <span className="badge">Mock E-Com Cart</span>
      </header>

      <h3>Products</h3>
      <ProductsGrid onCartChange={setCart} />

      <h3 style={{ marginTop: 16 }}>Your Cart</h3>
      <Cart cart={cart} onCartChange={setCart} />

      <div className="card">
        <h3>Checkout</h3>
        <div className="row">
          <input
            className="input"
            placeholder="Full name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            className="input"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <button className="btn" onClick={handleCheckout}>
            Pay (Mock)
          </button>
        </div>
        <p className="small">No real payments. Generates a mock receipt.</p>
      </div>

      <p className="footer">
        Built for Vibe Commerce screening. Responsive, minimal UI.
      </p>

      <ReceiptModal receipt={receipt} onClose={() => setReceipt(null)} />
    </div>
  );
}
