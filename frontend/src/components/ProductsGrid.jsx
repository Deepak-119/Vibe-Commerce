import { useEffect, useState } from 'react';
import { fetchProducts, addOrUpdateCart } from '../api';


export default function ProductsGrid({ onCartChange }) {
const [products, setProducts] = useState([]);
const [loading, setLoading] = useState(true);


useEffect(() => {
(async () => {
try { setProducts(await fetchProducts()); }
finally { setLoading(false); }
})();
}, []);


if (loading) return <p>Loading products…</p>;


return (
<div className="grid">
{products.map(p => (
<div key={p.id} className="card">
<h3>{p.name}</h3>
<p className="price">₹{p.price}</p>
<button className="btn" onClick={async () => {
const updated = await addOrUpdateCart(p.id, 1);
onCartChange(updated);
}}>Add to Cart</button>
</div>
))}
</div>
);
}