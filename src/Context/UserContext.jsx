import { createContext, useContext, useState, useEffect } from "react";

const UserContext = createContext();

export function UserProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  const [xp, setXp] = useState(() => Number(localStorage.getItem("userXp") || 725));
  const [dailyXp, setDailyXp] = useState(() => Number(localStorage.getItem("dailyXp") || 35));
  const [gems, setGems] = useState(() => Number(localStorage.getItem("userGems") || 1420));
  const [streak, setStreak] = useState(() => Number(localStorage.getItem("userStreak") || 14));
  const [hearts, setHearts] = useState(() => Number(localStorage.getItem("userHearts") || 5));
  const [isSuper, setIsSuper] = useState(() => localStorage.getItem("isSuper") === "true");

  useEffect(() => {
    const syncAll = () => {
      setXp(Number(localStorage.getItem("userXp") || 725));
      setDailyXp(Number(localStorage.getItem("dailyXp") || 35));
      setGems(Number(localStorage.getItem("userGems") || 1420));
      setStreak(Number(localStorage.getItem("userStreak") || 14));
      setHearts(Number(localStorage.getItem("userHearts") || 5));
      setIsSuper(localStorage.getItem("isSuper") === "true");
    };

    window.addEventListener("xpUpdated", syncAll);
    window.addEventListener("storage", syncAll);
    return () => {
      window.removeEventListener("xpUpdated", syncAll);
      window.removeEventListener("storage", syncAll);
    };
  }, []);

  const loginUser = (userData) => {
    const enrichedUser = {
      xp,
      dailyXp,
      gems,
      streak,
      ...userData,
    };
    setUser(enrichedUser);
    localStorage.setItem("user", JSON.stringify(enrichedUser));
    localStorage.setItem("currentUser", JSON.stringify(enrichedUser));
  };

  const addXp = (amount) => {
    const nextXp = xp + amount;
    const nextDailyXp = dailyXp + amount;
    setXp(nextXp);
    setDailyXp(nextDailyXp);
    localStorage.setItem("userXp", String(nextXp));
    localStorage.setItem("dailyXp", String(nextDailyXp));

    if (user) {
      const updated = { ...user, xp: nextXp, dailyXp: nextDailyXp };
      setUser(updated);
      localStorage.setItem("user", JSON.stringify(updated));
      localStorage.setItem("currentUser", JSON.stringify(updated));
    }

    window.dispatchEvent(new Event("xpUpdated"));
  };

  const addGems = (amount) => {
    const nextGems = Math.max(0, gems + amount);
    setGems(nextGems);
    localStorage.setItem("userGems", String(nextGems));
    window.dispatchEvent(new Event("xpUpdated"));
  };

  const updateHearts = (amount) => {
    const nextHearts = Math.min(5, Math.max(0, hearts + amount));
    setHearts(nextHearts);
    localStorage.setItem("userHearts", String(nextHearts));
    window.dispatchEvent(new Event("xpUpdated"));
  };

  const toggleSuper = (status) => {
    setIsSuper(status);
    if (status) {
      localStorage.setItem("isSuper", "true");
    } else {
      localStorage.removeItem("isSuper");
    }
    window.dispatchEvent(new Event("xpUpdated"));
  };

  const logoutUser = () => {
    setUser(null);
    localStorage.removeItem("user");
    localStorage.removeItem("currentUser");
  };

  return (
    <UserContext.Provider
      value={{
        user,
        xp,
        dailyXp,
        gems,
        streak,
        hearts,
        isSuper,
        loginUser,
        addXp,
        addGems,
        updateHearts,
        toggleSuper,
        logoutUser,
      }}
    >
      {children}
    </UserContext.Provider>
  );
}

export const useUser = () => useContext(UserContext);
