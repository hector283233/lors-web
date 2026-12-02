import api from "./client";

export const getCategories = () => api.get("/categories/").then((res) => res.data);
export const getProducts = (params = {}) => api.get("/products/", { params }).then((res) => res.data);
export const getProduct = (slug) => api.get(`/products/${slug}/`).then((res) => res.data);
export const getSiteSettings = () => api.get("/site/").then((res) => res.data);
export const sendQuote = (payload) => api.post("/quotes/", payload).then((res) => res.data);