"use client";
// import { createContext, useContext, useEffect, useState } from "react";
import React from "react";

const ThemeContext = React.createContext(null);

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = React.useState("light");

  React.useEffect(() => {
    const requested = new URLSearchParams(window.location.search).get("theme");
    const saved = window.localStorage.getItem("portfolio-theme");

    if (requested === "light" || requested === "dark") {
      setTimeout(() => {
        setTheme(requested);
      }, 0);
    }
    else if (saved === "light" || saved === "dark") {
      setTimeout(() => {
        setTheme(saved);
      }, 0);
    }
  }, []);
  React.useEffect(() => {
    document.documentElement.dataset.theme = theme;
    window.localStorage.setItem("portfolio-theme", theme);
  }, [theme]);

  const toggleTheme = () => setTheme((current) => current === "light" ? "dark" : "light");

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>
    {children}
  </ThemeContext.Provider>;
}

export const useTheme = () => {
  const value = React.useContext(ThemeContext);
  if (!value) throw new Error("useTheme must be used inside ThemeProvider");
  return value;
}
