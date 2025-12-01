import { createContext, useContext, useState, useEffect } from "react";

const StateContext = createContext({
  user: null,
  token: null,
  setUser: () => {},
  setToken: () => {},
  canAccessPayment: false,
  setCanAccessPayment: () => {},
  loading: true,
  hasUnreadNotifications: false,
  setHasUnreadNotifications: () => {},
  lastNotificationId: null,
  setLastNotificationId: () => {},
});

export const ContextProvider = ({ children }) => {
  const [user, _setUser] = useState(null);
  const [token, _setToken] = useState(null);
  const [loading, setLoading] = useState(true); // ✅ NEW
  const [hasUnreadNotifications, setHasUnreadNotifications] = useState(false);
  const [lastNotificationId, setLastNotificationId] = useState(null); // to detect new ones
  const [canAccessPayment, setCanAccessPayment] = useState(false);

  useEffect(() => {
    // Restore token and user safely after initial mount
    const storedToken = localStorage.getItem("ACCESS_TOKEN");
    const storedUser = localStorage.getItem("USER");

    if (storedToken) {
      _setToken(storedToken);
    }

    if (storedUser) {
      try {
        _setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem("USER");
      }
    }

    // ✅ Important: mark done after restoring
    setLoading(false);
  }, []);

  const setUser = (user) => {
    _setUser(user);
    if (user) {
      localStorage.setItem("USER", JSON.stringify(user));
    } else {
      localStorage.removeItem("USER");
    }
  };

  const setToken = (token) => {
    _setToken(token);
    if (token) {
      localStorage.setItem("ACCESS_TOKEN", token);
    } else {
      localStorage.removeItem("ACCESS_TOKEN");
    }
  };

  return (
    <StateContext.Provider
      value={{
        user,
        token,
        setUser,
        setToken,
        canAccessPayment,
        setCanAccessPayment,
        loading, // ✅ Expose loading to App.jsx
        hasUnreadNotifications,
        setHasUnreadNotifications,
        lastNotificationId,
        setLastNotificationId,
      }}
    >
      {children}
    </StateContext.Provider>
  );
};

export const useStateContext = () => useContext(StateContext);
