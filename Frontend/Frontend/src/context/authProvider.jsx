import { useState, useEffect } from "react";
import { AuthContext } from "./AuthContext";
import { getToken, removeToken } from "../utils/tokenHelper";

const parseJwt = (token) => {
  try {
    return JSON.parse(atob(token.split(".")[1]));
  } catch (err) {
    return null;
  }
};

const getUserFromToken = (token) => {
  if (!token) return null;
  const decoded = parseJwt(token);
  if (!decoded) return null;
  return {
    email: decoded.sub,
    role: decoded.role,
    name: decoded.name || decoded.sub
  };
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setTokenState] = useState(getToken());
  const [role, setRole] = useState(null);

  useEffect(() => {
    const storedToken = getToken();
    if (storedToken) {
      const userData = getUserFromToken(storedToken);
      setUser(userData);
      setRole(userData?.role);
      setTokenState(storedToken);
    }
  }, []);

  const login = (newToken) => {
    localStorage.setItem("token", newToken);
    setTokenState(newToken);
    const userData = getUserFromToken(newToken);
    setUser(userData);
    setRole(userData?.role);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const logout = () => {
    removeToken();
    localStorage.removeItem("user");
    setUser(null);
    setTokenState(null);
    setRole(null);
    window.location.href = "/login";
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        role,
        login,
        logout,
        isAuthenticated: !!token
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
