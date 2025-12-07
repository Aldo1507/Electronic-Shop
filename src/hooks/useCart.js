import { useContext } from "react";
import cartContext from "../context/cartContext";

function useCartContext() {
  return useContext(cartContext);
}

export default useCartContext;
