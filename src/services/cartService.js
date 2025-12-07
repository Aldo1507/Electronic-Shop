import apiClient from "../utils/api-client";

export function addCartAPI(id, quantity) {
  return apiClient.post(`/cart/${id}`, { quantity });
}

export async function getCartAPI() {
  return await apiClient.get("/cart");
}

export function removeFromCartAPI(id) {
  return apiClient.patch(`/cart/remove/${id}`);
}

export function increaseAmountAPI(id) {
  return apiClient.patch(`/cart/increase/${id}`);
}

export function decreaseAmountAPI(id) {
  return apiClient.patch(`/cart/decrease/${id}`);
}
