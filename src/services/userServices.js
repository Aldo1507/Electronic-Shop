import apiClient from "../utils/api-client";
import { jwtDecode } from "jwt-decode";

export async function signup(formData, profilePic) {
  const body = new FormData();

  body.append("name", formData.name);
  body.append("email", formData.email);
  body.append("password", formData.password);
  body.append("deliveryAddress", formData.deliveryAddress);
  body.append("profilePic", profilePic);

  const { data } = await apiClient.post("/user/signup", body);

  localStorage.setItem("token", data.token);
}

export async function login(formData) {
  const { data } = await apiClient.post("/user/login", formData);

  localStorage.setItem("token", data.token);
}

export function logout() {
  localStorage.removeItem("token");
}

export function getUser() {
  try {
    const jwt = localStorage.getItem("token");
    return jwtDecode(jwt);
  } catch (error) {
    return null;
  }
}
