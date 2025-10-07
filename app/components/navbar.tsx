import Github from "../icons/github.svg?react";
import Sun from "../icons/sun.svg?react";
import Moon from "../icons/moon.svg?react";
import { useEffect, useState } from "react";
import { Link } from "react-router";

function Navbar() {
  const [theme, setTheme] = useState("default");
  const toggleTheme = () => {
    const currentTheme = localStorage.getItem("theme");
    const newTheme = !currentTheme
      ? "dim"
      : currentTheme === "default"
        ? "dim"
        : "default";
    localStorage.setItem("theme", newTheme);
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
  };

  useEffect(() => {
    const savedTheme = localStorage.getItem("theme");
    // set the theme
    if (savedTheme) {
      setTheme(savedTheme);
    }
    document.documentElement.setAttribute(
      "data-theme",
      savedTheme || "default"
    );
  }, []);

  return (
    <div className=" flex justify-between">
      <Link to="/">
        <span className="flex items-center gap-2">
          <Github />
          <p className="font-bold text-xl">Git Explorer</p>
        </span>
      </Link>
      <label className="swap">
        {/* this hidden checkbox controls the state */}
        <input
          type="checkbox"
          checked={theme === "dim"}
          onChange={toggleTheme}
        />

        {/* volume on icon */}
        <Sun className="swap-off" />

        {/* volume off icon */}
        <Moon className="swap-on" />
      </label>
    </div>
  );
}

export default Navbar;
