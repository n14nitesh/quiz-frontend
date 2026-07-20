import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

// Categories
export const getAllCategories = async () => {
  const response = await api.get("/category/all");
  return response.data;
};

// All Subcategories
export const getAllSubcategories = async () => {
  const response = await api.get("/subcategory/all");
  return response.data;
};

// Subcategories By Category
export const getSubcategories = async (categoryId) => {
  const response = await api.get(
    `/subcategory/category/${categoryId}`
  );

  return response.data;
};

export default api;