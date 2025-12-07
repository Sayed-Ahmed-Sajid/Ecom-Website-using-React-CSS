// src/api/api.js

const BASE_URL = "https://fakestoreapi.com/products";

export async function fetchProducts() {
  const res = await fetch(BASE_URL);
  return await res.json();
}

export async function fetchProductById(id) {
  const res = await fetch(`${BASE_URL}/${id}`);
  return await res.json();
}
