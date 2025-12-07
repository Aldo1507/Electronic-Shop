import { createContext, useState } from "react";
import { getUser } from "../services/userServices";

const userContext = createContext(null);

export function UserProvider({ children }) {
  const [user, setUser] = useState(null);

  const getAuthUser = () => {
    try {
      const user = getUser();
      if (Date.now() >= user.exp * 1000) {
        localStorage.removeItem("token");
        location.reload();
      } else {
        setUser(user);
      }
    } catch (error) {}
  };

  const valueToShare = {
    user,
    setUser,
    getAuthUser,
  };

  return (
    <userContext.Provider value={valueToShare}>{children}</userContext.Provider>
  );
}

export default userContext;
