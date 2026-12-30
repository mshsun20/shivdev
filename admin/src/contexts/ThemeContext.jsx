import React from "react";

const ThemeContext = React.createContext(null);

export function ThemeProvider({ children }) {
  const [theme, setTheme] = React.useState(
    () => localStorage.getItem("shivdev-admin-theme") || "light"
  );

  React.useEffect(() => {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem("shivdev-admin-theme", theme);
  }, [theme]);

  const value = React.useMemo(
    () => ({
      theme,
      toggleTheme: () =>
        setTheme((current) =>
          current === "light" ? "dark" : "light"
        ),
      setTheme
    }),
    [theme]
  );

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = React.useContext(ThemeContext);

  if (!context) {
    throw new Error(
      "useTheme must be used within a ThemeProvider."
    );
  }

  return context;
}
