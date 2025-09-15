import { apiClient } from "../lib/axios";

import { paths } from "../core/paths"; 

export interface Product {
  id: number;
  name: string;
  price: string;
  imgUrl: string;
  isHome: number;
  stock:number;
}
export interface User {
  id: number;
  name: string;
  surname: string;
  imgUrl: string;
  email: string;
  password:string;
}
export interface PaginatedResponse<T> {
  totalItems: number;
  totalPages: number;
  currentPage: number;
  data: T[];
}


export async function getProducts({brand, page, sort}: {page:number;brand:string;sort:string}, searchDebounce:string) {
  const res = await apiClient.get<PaginatedResponse<Product>>(`${paths.products}?page=${page}&brand=${brand}&search=${searchDebounce}&sort=${sort}`);

  return res.data;
};
export async function getProduct(id:string| undefined) {
  const res = await apiClient.get<Product>(`${paths.products}/${id}`);

  return res.data;
};
export async function getUser(id:number| undefined) {
  const res = await apiClient.get<User>(`${paths.user}/${id}`);

  return res.data;
};
