import axios from 'axios';


export const api = axios.create({ baseURL: '' }); // proxied via Vite to :5000


export async function fetchProducts() {
const { data } = await api.get('/api/products');
return data;
}


export async function fetchCart() {
const { data } = await api.get('/api/cart');
return data;
}


export async function addOrUpdateCart(productId, qty) {
const { data } = await api.post('/api/cart', { productId, qty });
return data;
}


export async function removeFromCart(productId) {
const { data } = await api.delete(`/api/cart/${productId}`);
return data;
}


export async function checkout() {
const { data } = await api.post('/api/checkout', {});
return data; // { receiptId, total, items, timestamp }
}