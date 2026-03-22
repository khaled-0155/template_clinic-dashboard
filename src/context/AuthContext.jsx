import { createContext } from "react";
import { useProfile } from "../hooks/useAuth";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const token = localStorage.getItem("accessToken");

  // 🔥 Only fetch profile if token exists
  const {
    data: user,
    isLoading,
    isFetching,
  } = useProfile({
    enabled: !!token,
  });

  const loading = token ? isLoading || isFetching : false;

  const logout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("refreshToken");
    window.location.href = "/auth/login";
  };

  return (
    <AuthContext.Provider
      value={{
        user: token ? user : null,
        loading,
        isAuthenticated: !!user,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
