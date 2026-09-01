import { useEffect, useState } from "react";
import Button from "../ui/Button.jsx";

const getInitialTheme = () => {
  return localStorage.getItem('theme') || 'light'
}

const Topbar = () => {
  const [theme, setTheme] = useState(getInitialTheme);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  };

  return (
    <div className="topbar">
      <div className="topbar-left">
        <h2>VMware Cloud Director</h2>
      </div>
      <div className="topbar-right">
        <Button onClick={toggleTheme}>{theme === "light" ? "Dark" : "Light"}</Button>
      </div>
    </div>
  );
};

export default Topbar;
