import { Route, Routes } from "react-router";
import HomePage from "../components/Home/HomePage";
import ProductsPage from "../components/Products/ProductsPage";
import ProductDetails from "../components/Products/ProductsDetails";
import Login from "../components/Auth/Login";
import Signup from "../components/Auth/Signup";
import Logout from "../components/Auth/Logout";
import Cart from "../components/Cart/Cart";
import MyOrders from "../components/MyOrders/MyOrders";
import ProtectedRoute from "./ProtectedRoute";

export default function Routing() {
  return (
    <Routes>
      <Route index element={<HomePage />} />

      <Route path="products" element={<ProductsPage />} />

      <Route path="products/:id" element={<ProductDetails />} />

      <Route path="login" element={<Login />} />
      <Route path="signup" element={<Signup />} />

      <Route element={<ProtectedRoute />}>
        <Route path="my-orders" element={<MyOrders />} />
        <Route path="cart" element={<Cart />} />
        <Route path="logout" element={<Logout />} />
      </Route>
    </Routes>
  );
}
