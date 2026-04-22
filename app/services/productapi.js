import axios from "axios";

const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_PRODUCTS_API_URL,
});


export const getAllProducts = async () => {
  try {
    const res = await api.get("/products");
    return res.data.products;
  } catch (error) {
    console.error("Error fetching products:", error);
    return [];
  }
};

// Get single product
export const getProductById = async (id) => {
  try {
    const res = await api.get(`/products/${id}`);
    return res.data;
  } catch (error) {
    console.error("Error fetching product:", error);
    return null;
  }
};

// Get products by category
export const getProductsByCategory = async (category) => {
  try {
    const res = await api.get(`/products/category/${category}`);
    return res.data.products;
  } catch (error) {
    console.error(error.message);
    return [];
  }
};

// Search products
export const searchProducts = async (query) => {
  try {
    const { data } = await api.get(`/products/search?q=${query}`);
    return data.products;
  } catch (error) {
    console.error(error.message);
    return [];
  }
};

// Get all categories
export const getCategories = async () => {
  try {
    const res = await api.get("/products/categories");
    return res.data.slice(0, 10);
  } catch (error) {
    console.error("Error fetching categories:", error);
    return [];
  }
};