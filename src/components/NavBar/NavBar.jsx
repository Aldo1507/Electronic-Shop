import { useEffect, useState } from "react";
import Links from "./Link";
import { Link, useNavigate } from "react-router";
import cartLogo from "../../assets/shopping-cart.png";
import { getSuggestions } from "../../services/productServices";
import useUserContext from "../../hooks/useUser";
import useCartContext from "../../hooks/useCart";

export default function NavBar() {
  const { user } = useUserContext();
  const { cart } = useCartContext();

  const [search, setSearch] = useState("");
  const [selectedItem, setSelectedItem] = useState(-1);
  const [suggestions, setSuggestions] = useState([]);

  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (search.trim() !== "") {
      navigate(`/products?search=${search.trim()}`);
    }
    setSearch("");
    setSuggestions([]);
  };

  useEffect(() => {
    if (search.trim() !== "") {
      getSuggestions(search)
        .then((res) => setSuggestions(res.data))
        .catch((err) => console.log(err));
    }
  }, [search]);

  const handleKeyDown = (e) => {
    if (e.key === "ArrowDown") {
      setSelectedItem((currentIndex) =>
        currentIndex === suggestions.length - 1 ? 0 : currentIndex + 1
      );
    } else if (e.key === "ArrowUp") {
      setSelectedItem((currentIndex) =>
        currentIndex === 0 ? suggestions.length - 1 : currentIndex - 1
      );
    } else if (e.key === "Enter" && selectedItem > -1) {
      const el = suggestions[selectedItem];
      navigate(`/products?search=${el.title}`);
      setSearch("");
      setSuggestions([]);
      setSelectedItem(-1);
    } else if (e.key === "Escape") {
      setSearch("");
      setSuggestions([]);
      setSelectedItem(-1);
    }
  };

  return (
    <nav className="flex items-center justify-between bg-[#fff] px-10">
      <div className="flex items-center">
        <a
          href="/"
          className="text-[32px] font-bold mr-[30px] text-[#3b38f8] text-shadow-[2px_2px_2px_orange]"
        >
          ElectronicShop
        </a>
        <form
          action=""
          className="flex items-center w-[450px] h-10 border-2 border-[#cdcdcd] p-[3px] rounded-[5px] gap-[5px] relative"
          onSubmit={handleSubmit}
        >
          <input
            className="flex-1 px-[7px] text-xl font-medium border-none outline-none"
            type="text"
            placeholder="Search Products"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button
            className="px-2.5 h-full text-xl font-medium border-none rounded-[5px] bg-[#3b38f8] text-white cursor-pointer"
            type="submit"
          >
            Search
          </button>

          {suggestions.length > 0 && (
            <ul className="absolute top-[110%] left-0 w-full z-50 flex flex-col bg-white p-2.5 rounded-[5px] list-none shadow-[0px_3px_8px_rgba(0,0,0,0.24)] transition-all duration-300">
              {suggestions.map((s, i) => (
                <li
                  key={i}
                  className={
                    selectedItem === i
                      ? "p-2.5 text-lg hover:bg-[#f1f1f1] bg-[#f1f1f1]"
                      : "p-2.5 text-lg hover:bg-[#f1f1f1]"
                  }
                >
                  <Link
                    to={`/products?search=${s.title}`}
                    onClick={() => {
                      setSearch("");
                      setSuggestionss([]);
                    }}
                  >
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </form>
      </div>
      <div className="flex items-center text-xl gap-2.5">
        <Links title="Home" link="/" />
        <Links title="Products" link="/products" />
        {!user && (
          <>
            <Links title="LogIn" link="/login" />
            <Links title="SignUp" link="/signup" />
          </>
        )}

        {user && (
          <>
            <Links title="My Orders" link="/my-orders" />
            <a
              href="/cart"
              className="flex items-center transition-all duration-300 hover:text-orange-400"
            >
              <img src={cartLogo} alt="Cart" className="w-5 h-5 mr-1.5" />
              Cart
              <p className="flex items-center justify-center w-5 h-5 rounded-full text-[15px] text-white bg-[#3b38f8] ml-[5px]">
                {cart.length}
              </p>
            </a>
            <Links title="Logout" link="/logout" />
          </>
        )}
      </div>
    </nav>
  );
}
