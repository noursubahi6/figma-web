import axios from "axios";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";

const PRODUCTS_URL = "https://test-backend.abdulrahman-hares.com/api/products";

export const getProduct = async (id) => {
  const response = await axios.get(`${PRODUCTS_URL}/${id}`);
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

export function useProduct(id) {
  return useQuery({
    queryKey: ["product", id],
    queryFn: () => getProduct(id),
    enabled: !!id,
  });
}

export function useUpdateProduct() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: updateProduct,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["products"] });
    },
  });
}