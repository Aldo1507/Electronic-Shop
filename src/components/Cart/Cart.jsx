import config from "../../config.json";
import { memo, useMemo, useState } from "react";
import useUserContext from "../../hooks/useUser";
import useCartContext from "../../hooks/useCart";
import { toast } from "react-toastify";
import { checkoutAPI } from "../../services/orderServices";

import remove from "../../assets/remove.png";
import userSvg from "../../assets/user.jpg";
import spinner from "../../assets/loading-spinner.gif";

import ProductDetailsCount from "../Products/ProductDetailsCount";
import Table from "../../Share/Table";

function Cart() {
  const { user } = useUserContext();
  const { cart, setCart, removeFromCart } = useCartContext();

  const [isLoading, setIsLodaing] = useState(false);

  const subTotal = useMemo(() => {
    let total = 0;
    cart.forEach((c) => (total += c.product.price * c.quantity));

    return total;
  }, [cart]);

  const checkout = () => {
    const oldCart = [...cart];
    setIsLodaing(true);
    checkoutAPI()
      .then(() => {
        toast.success("Checkout completed!");
        setCart([]);
      })
      .catch(() => {
        toast.error("Something went wrong!");
        setCart(oldCart);
      })
      .finally(() => setIsLodaing(false));
  };

  return (
    <section className="flex items-center flex-col justify-center w-3/5 my-0 mx-auto py-8 px-12">
      <div className="flex items-center gap-4 mb-8">
        {user?.profilePic ? (
          <img
            className="w-[80px] h-[80px] object-cover rounded-full"
            src={`${config.backendUrl}/profile/${user.profilePic}`}
            alt="User profile"
          />
        ) : (
          <img src={userSvg} alt="User profile" />
        )}
        <div>
          <p className="text-[21px] font-[600]">{user?.name}</p>
          <p>{user?.email}</p>
        </div>
      </div>

      {cart && (
        <>
          <Table headings={["Item", "Price", "Quantity", "Total", "Remove"]}>
            <tbody className="h-[50px] text-center">
              {cart.map(({ product, quantity }) => (
                <tr
                  className="h-[50px] text-center even:bg-[#f5f5f5] "
                  key={product._id}
                >
                  <td>{product.title}</td>
                  <td>${product.price}</td>
                  <td className="flex items-center h-[50px] justify-center">
                    <ProductDetailsCount
                      count={quantity}
                      productId={product._id}
                      stock={product.stock}
                    />
                  </td>
                  <td>${product.price * quantity}</td>
                  <td>
                    <button
                      className="w-[35px] h-[35px] cursor-pointer border-none outline-none bg-transparent"
                      onClick={() => removeFromCart(product._id)}
                    >
                      <img className="w-full" src={remove} alt="remove icon" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </Table>

          <table className="self-end w-[400px] border-collapse text-base mt-4 bg-[#fff]">
            <tbody className="h-[50px] text-center">
              <tr className="h-[50px] text-center even:bg-[#f5f5f5]">
                <td className="py-3 px-5 border-[3px] border-[#e5e5e5]">
                  Subtotal
                </td>
                <td className="py-3 px-5 border-[3px] border-[#e5e5e5]">
                  ${subTotal}
                </td>
              </tr>
              <tr>
                <td className="py-3 px-5 border-[3px] border-[#e5e5e5]">
                  Shipping Charge
                </td>
                <td className="py-3 px-5 border-[3px] border-[#e5e5e5]">
                  ${subTotal <= 1000 ? "0" : "5"}
                </td>
              </tr>
              <tr className="text-xl font-bold">
                <td className="py-3 px-5 border-[3px] border-[#e5e5e5]">
                  Total
                </td>
                <td className="py-3 px-5 border-[3px] border-[#e5e5e5] text-end w-[120px]">
                  ${subTotal <= 1000 ? subTotal : subTotal + 5}
                </td>
              </tr>
            </tbody>
          </table>
        </>
      )}

      {cart.length > 0 && (
        <button
          disabled={isLoading}
          className="bg-[#3b38f8] text-white border-none outline-none rounded-[5px] text-lg self-end h-[38px] my-4 px-4 cursor-pointer disabled:bg-[#3b38f880]"
          onClick={checkout}
        >
          Checkout
        </button>
      )}
    </section>
  );
}

export default memo(Cart);
