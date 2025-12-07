import apiClient from "../utils/api-client";

export async function getSuggestions(search) {
  return await apiClient.get(`/products/suggestions?search=${search}`);
}
