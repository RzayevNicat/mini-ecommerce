import { apiClient } from "../lib/axios";

import { paths } from "../core/paths"; 
import { useMutation, useQueryClient } from "@tanstack/react-query";

interface DataType  {
    userId:number,
    productId:number,
    quantity:number
}
interface Product {
  id: number;
  name: string;
  price: number;
  imgUrl: string;
}

interface BasketItem {
  id: number;
  quantity: number;
  Product: Product;
}

export async function addBasket(data:DataType) {
  const res = await apiClient.post(`${paths.basket}/add`,data);

  return res.data;
};
export async function getBasketForUser(id:string| undefined) {
  const res = await apiClient.get<BasketItem[]>(`${paths.basket}/${id}`);

  return res.data;
};
export async function decreaseBasket(id:number | string) {
  const res = await apiClient.post(`${paths.basket}/decrease/${id}`,);
  return res.data
  
}
export async function deleteBasket(id:number | string) {
  const res = await apiClient.delete(`${paths.basket}/${id}`,);
  return res.data
  
}
export const useAddToBasket = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: addBasket,
    onSuccess: () => {
      // səbət siyahısını yenilə
      queryClient.invalidateQueries({ queryKey: ["basket"] });
    },
  });
};