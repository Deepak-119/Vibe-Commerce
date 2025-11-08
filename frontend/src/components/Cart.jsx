import { addOrUpdateCart, removeFromCart } from "../api";

export default function Cart({ cart, onCartChange }) {
  const items = cart?.items || [];
  const total = cart?.total || 0;

  if (!items.length)
    return (
      <div className="card">
        <p>Your cart is empty.</p>
      </div>
    );

  return (
    <div className="card">
      <h3>Cart</h3>
      {items.map((it) => (
        <div
          key={it.productId}
          className="row"
          style={{
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "10px",
          }}
        >
          <div>
            <div>{it.name}</div>
            <div className="small">
              ₹{it.price} × {it.qty} = ₹{it.lineTotal}
            </div>
          </div>

          <div
            className="row"
            style={{ alignItems: "center", gap: "8px", flexWrap: "nowrap" }}
          >
            <button
              className="btn ghost"
              onClick={async () => {
                const nextQty = Math.max(0, it.qty - 1);
                const updated = await addOrUpdateCart(it.productId, nextQty);
                onCartChange(updated);
              }}
            >
              −
            </button>

            <span style={{ width: "24px", textAlign: "center" }}>{it.qty}</span>

            <button
              className="btn ghost"
              onClick={async () => {
                const updated = await addOrUpdateCart(it.productId, it.qty + 1);
                onCartChange(updated);
              }}
            >
              +
            </button>

            <button
              className="btn ghost"
              style={{
                background: "#ff4d4d",
                color: "white",
                border: "none",
                padding: "6px 10px",
              }}
              onClick={async () => {
                const updated = await removeFromCart(it.productId);
                onCartChange(updated);
              }}
            >
              Remove
            </button>
          </div>
        </div>
      ))}

      <hr />
      <div className="row" style={{ justifyContent: "space-between" }}>
        <strong>Total</strong>
        <strong>₹{total}</strong>
      </div>
    </div>
  );
}
