import { useQuery } from "@tanstack/react-query";

import { getProducts } from "../../api/products/products-api";

function useProducts() {
  return useQuery({
    queryKey: ["products"],

    queryFn: getProducts,
  });
}

export default useProducts;
