import { useState, useEffect } from "react";
import appleIcon from "../assets/apple-touch-icon.webp";

const Headernav = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    // Check initial theme
    if (
      localStorage.theme === "dark" ||
      (!("theme" in localStorage) &&
        window.matchMedia("(prefers-color-scheme: dark)").matches)
    ) {
      document.documentElement.classList.add("dark");
      setIsDark(true);
    }
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const toggleTheme = () => {
    document.documentElement.classList.toggle("dark");
    if (document.documentElement.classList.contains("dark")) {
      localStorage.theme = "dark";
      setIsDark(true);
    } else {
      localStorage.theme = "light";
      setIsDark(false);
    }
  };

  return (
    <header className="py-7 fixed shadow-md w-full z-50 bg-white dark:bg-gray-900 dark:text-white/80">
      <div className="container">
        {/* wrapper */}
        <div className="flex justify-between items-center">
          {/* logo */}
          <div className="flex items-center gap-2">
            <img className="size-8" src={appleIcon} alt="logo" />
            <span className="text-xl font-bold">MyApp</span>
          </div>
          {/* nav */}
          <nav className="headerNav">
            <ul
              className={`flex flex-col gap-5 fixed w-full text-left items-start overflow-hidden right-0 h-0 opacity-0 duration-300 md:opacity-100 md:flex-row md:items-center md:top-auto md:h-auto md:static md:shadow-none ${
                isOpen
                  ? "open h-fit opacity-100 bg-white dark:bg-gray-900 shadow-md w-full top-22 px-4 pb-3 duration-300 md:shadow-none md:px-0 md:pb-0"
                  : ""
              }`}
            >
              <li>
                <a href="#home">Home</a>
              </li>
              <li>
                <a href="#about">About</a>
              </li>
              <li>
                <a href="#services">Services</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
              <li>
                <a>
                  <button id="themeToggle" onClick={toggleTheme}>
                    {isDark ? "☀️" : "🌙"}
                  </button>
                </a>
              </li>
            </ul>
          </nav>
          {/* toggle menu */}
          <div
            className={`toggleMenu flex flex-col gap-1 md:hidden ${
              isOpen ? "open" : ""
            }`}
            onClick={toggleMenu}
          >
            <span className="inline-block w-5 h-0.5 rounded-xl bg-black/80 dark:bg-white/80"></span>
            <span className="inline-block w-5 h-0.5 rounded-xl bg-black/80 dark:bg-white/80"></span>
            <span className="inline-block w-5 h-0.5 rounded-xl bg-black/80 dark:bg-white/80"></span>
          </div>
          {/* transparent backdrop */}
          <div
            className={`transparent ${
              isOpen ? "open" : ""
            } fixed h-screen w-full backdrop-blur-sm left-0 top-75 duration-300 overflow-y-hidden md:hidden`}
            onClick={toggleMenu}
          ></div>
        </div>
      </div>
    </header>
  );
};

export default Headernav;
