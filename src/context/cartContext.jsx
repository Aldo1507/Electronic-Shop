import { createContext, useCallback, useState } from "react";
import {
  addCartAPI,
  decreaseAmountAPI,
  getCartAPI,
  increaseAmountAPI,
  removeFromCartAPI,
} from "../services/cartService";
import { toast } from "react-toastify";
import useUserContext from "../hooks/useUser";

const cartContext = createContext(null);

export function CartProvider({ children }) {
  const { user } = useUserContext();
  const [cart, setCart] = useState([]);

  const addToCart = useCallback(
    (product, quantity) => {
      const uppdatedCart = [...cart];
      const productIndex = uppdatedCart.findIndex(
        (item) => item.product._id === product._id
      );

      if (productIndex === -1) {
        uppdatedCart.push({ product, quantity });
      } else {
        uppdatedCart[productIndex].quantity += quantity;
      }

      setCart(uppdatedCart);

      addCartAPI(product._id, quantity)
        .then((res) => toast.success("Product added to cart successfully!"))
        .catch((err) => toast.error("Something went wrong!"));
    },
    [cart]
  );

  const getCart = useCallback(() => {
    getCartAPI()
      .then((res) => {
        setCart(res.data);
      })
      .catch((err) => {
        console.log(err.message);
        toast.error("Something went wrong!");
      });
  }, [user]);

  const removeFromCart = useCallback(
    (id) => {
      const oldCart = [...cart];

      const updatedCart = oldCart.filter((c) => c.product._id !== id);

      setCart(updatedCart);

      removeFromCartAPI(id)
        .then(() => toast.success("Product deleted successfully!"))
        .catch(() => {
          toast.error("Something went wrong!");
          setCart(oldCart);
        });
    },
    [cart]
  );

  const updateAmount = useCallback(
    (type, id) => {
      const oldCart = [...cart];
      const updatedCart = [...cart];

      const productIndex = updatedCart.findIndex(
        (item) => item.product._id === id
      );

      if (type === "increase") {
        updatedCart[productIndex].quantity += 1;
        setCart(updatedCart);

        increaseAmountAPI(id).catch(() => {
          toast.error("Something went wrong!");
          setCart(oldCart);
        });
      }

      if (type === "decrease") {
        updatedCart[productIndex].quantity -= 1;
        setCart(updatedCart);

        decreaseAmountAPI(id).catch(() => {
          toast.error("Something went wrong!");
          setCart(oldCart);
        });
      }
    },
    [cart]
  );

  const valueToShare = {
    cart,
    setCart,
    addToCart,
    getCart,
    removeFromCart,
    updateAmount,
  };

  return (
    <cartContext.Provider value={valueToShare}>{children}</cartContext.Provider>
  );
}

export default cartContext;
