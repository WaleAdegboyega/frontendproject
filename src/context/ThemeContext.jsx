import { createContext, useContext, useState, useEffect } from "react";

ThemeContext = createContext();

export function ThemeProvider ({children}) {
    const [isDark, setIsDark] = useState(() => {
        const saved = localStorage.getItem("reactmart-theme");
        return saved === "dark";
    });

    useEffect(() => {
        if (isDark) {
            document.documentElement.classlist.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
        localStorage.setItem("reactmart-theme", isDark ? "dark" : "light");
    }, [isDark]);


}