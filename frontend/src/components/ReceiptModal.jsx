export default function ReceiptModal({ receipt, onClose }) {
  if (!receipt) return null;

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal" onClick={e => e.stopPropagation()}>
        <h3>Receipt</h3>
        <p className="small">ID: {receipt.receiptId}</p>
        <p className="small">Time: {new Date(receipt.timestamp).toLocaleString()}</p>
        <hr />

        {receipt.items?.map(it => (
          <div
            key={it.productId}
            className="row"
            style={{ justifyContent: "space-between" }}
          >
            <span>
              {it.name} × {it.qty}
            </span>
            <span>₹{it.lineTotal}</span>
          </div>
        ))}

        <hr />
        <div className="row" style={{ justifyContent: "space-between" }}>
          <strong>Total</strong>
          <strong>₹{receipt.total}</strong>
        </div>

        <div style={{ marginTop: 12, textAlign: "right" }}>
          <button className="btn" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
