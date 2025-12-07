import { useEffect } from "react";
import "./App.css";
import NavBar from "./components/NavBar/NavBar";
import Routing from "./Routing/Routing";
import { setAuthToken } from "./utils/setAuthToken";

import useUserContext from "./hooks/useUser";
import useCartContext from "./hooks/useCart";
import { ToastContainer } from "react-toastify";

setAuthToken(localStorage.getItem("token"));

function App() {
  const { user, getAuthUser } = useUserContext();
  const { getCart } = useCartContext();

  useEffect(() => {
    getAuthUser();
  }, []);

  useEffect(() => {
    if (user) getCart();
  }, [user]);

  return (
    <div className="grid grid-rows-[80px_auto]">
      <NavBar />
      <main>
        <ToastContainer position="bottom-right" autoClose={5000} />
        <Routing />
      </main>
    </div>
  );
}

export default App;
