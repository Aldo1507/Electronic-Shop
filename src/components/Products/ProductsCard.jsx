import star from "../../assets/white-star.png";
import basket from "../../assets/basket.png";
import config from "../../config.json";
import { NavLink } from "react-router";
import useUserContext from "../../hooks/useUser";
import useCartContext from "../../hooks/useCart";

export default function ProductCard({ p }) {
  const { user } = useUserContext();
  const { addToCart } = useCartContext();

  return (
    <article className="w-[250px] h-auto m-5 rounded-xl overflow-hidden bg-white shadow-[0px_3px_8px_rgb(0,0,0,0.24)] transition-all duration-300 hover:-translate-y-2.5 hover:shadow-[2px_5px_10px_rgb(0,0,0,0.24)]">
      <div className="h-[200px] flex justify-center border-b-2 border-[#e5e5e5] py-2.5">
        <NavLink to={user ? `/products/${p._id}` : "/login"}>
          <img
            src={`${config.backendUrl}/products/${p.images[0]}`}
            alt="Product image"
            className="h-full"
          />
        </NavLink>
      </div>

      <div className="py-2.5 px-5">
        <h3 className="text-xl font-bold">${p.price}</h3>
        <p className="text-lg mt-[5px]">{p.title}</p>

        <footer className="flex items-center justify-between scroll-mt-2.5">
          <div className="flex items-center">
            <p className="flex items-center justify-center h-[30px] w-[60px] px-[5px] py-2.5 bg-orange-400 text-white font-[600] rounded-md">
              <img src={star} alt="Rating" className="w-5 mr-[5px]" />
              {p.reviews.rate}
            </p>

            <p className="text-[16px] ml-2.5 text-[#c1c1c1] px-2.5 border-l-1 border-[#c1c1c1]">
              {p.reviews.counts}
            </p>
          </div>
          {p.stock > 0 ? (
            <a
              href={user ? `/products/${p._id}` : "/login"}
              className="w-10 border-none rounded-full bg-transparent cursor-pointer"
              onClick={() => addToCart(p, 1)}
            >
              <img src={basket} alt="Add to cart" />
            </a>
          ) : (
            <p className="text-xs text-red-500 text-center">
              Sorry! This product is out of stock.
            </p>
          )}
        </footer>
      </div>
    </article>
  );
}
