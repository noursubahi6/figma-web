import axios from "axios";

const PRODUCTS_URL = "https://test-backend.abdulrahman-hares.com/api/products";

export const getProducts = async () => {
  const response = await axios.get(PRODUCTS_URL);
  return response.data;
};

export const getProduct = async (id) => {
  const response = await axios.get(`${PRODUCTS_URL}/${id}`);
  return response.data;
};
export const createProduct = async (productData) => {
  const token = localStorage.getItem("token");
  const response = await axios.post("https://test-backend.abdulrahman-hares.com/api/products", productData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  return response.data;
};
export const updateProduct = async ({ id, productData }) => {
  const token = localStorage.getItem("token");
  const response = await axios.patch(`${PRODUCTS_URL}/${id}`, productData, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export const deleteProduct = async (id) => {
  const token = localStorage.getItem("token");
  const response = await axios.delete(`${PRODUCTS_URL}/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};
