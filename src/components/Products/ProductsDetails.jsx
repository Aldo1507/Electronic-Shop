import { Fragment, useEffect, useState } from "react";
import { NavLink, useParams } from "react-router";
import config from "../../config.json";
import classNames from "classnames";
import ProductDetailsSkeleton from "./ProductsDetailsSkeleton";
import ProductDetailsCount from "./ProductDetailsCount";
import { useData } from "../../hooks/useData";
import useCartContext from "../../hooks/useCart";

export default function ProductDetails() {
  const { addToCart } = useCartContext();

  const { id } = useParams();

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);

  const { data, error, isLoading } = useData(`/products/${id}`);

  return (
    <section className="flex items-center justify-center py-8 px-12">
      {isLoading ? (
        <ProductDetailsSkeleton />
      ) : (
        <>
          <div className="flex items-center justify-center relative">
            <div className="flex flex-col flex-wrap gap-3.5 p-2 m-4">
              {data.images.map((img, i) => (
                <Fragment key={i}>
                  <img
                    src={`${config.backendUrl}/products/${img}`}
                    alt="thumbnails"
                    className={classNames(
                      "w-20 h-20 object-scale-down rounded-[5px] cursor-pointer transition-all duration-300 shadow-[0px_3px_8px_rgba(0,0,0,0.24)] bg-white",
                      selectedImage === i
                        ? "scale-[1.12] border-1 border-blue-700"
                        : ""
                    )}
                    onClick={() => setSelectedImage(i)}
                  />
                </Fragment>
              ))}
            </div>

            <img
              src={`${config.backendUrl}/products/${data.images[selectedImage]}`}
              alt="iPhone 14 Pro"
              className="w-[550px] h-[550px] object-scale-down rounded-[10px] shadow-[0px_3px_8px_rgba(0,0,0,0.24)] bg-white"
            />

            <div className="w-[35%] py-4 px-6">
              <NavLink
                className="absolute top-0 right-20 text-lg cursor-pointer underline transition-all duration-300 hover:text-orange-400"
                to={"/products"}
              >
                Go Back
              </NavLink>
              <h1 className="text-[32px] font-bold mb-4">{data.title}</h1>
              <p className="leading-[1.4] mb-4">{data.description}</p>
              <p className="text-2xl font-bold mb-4">${data.price}</p>

              <div className="text-xl font-bold mb-2.5">Quantity:</div>

              {data.stock !== 0 ? (
                <>
                  <ProductDetailsCount
                    stock={data.stock}
                    count={quantity}
                    setCount={setQuantity}
                  />

                  <button
                    onClick={() => {
                      addToCart(data, quantity);
                      setQuantity(1);
                    }}
                    className="w-fit py-2 px-[18px] h-full text-xl font-medium border-none rounded-[5px] bg-[#3b38f8] text-white cursor-pointer"
                  >
                    Add to Cart
                  </button>
                </>
              ) : (
                <p className="text-sm text-red-500 text-center">
                  Sorry! This product is out of stock
                </p>
              )}
            </div>
          </div>
        </>
      )}
    </section>
  );
}
