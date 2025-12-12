import React, { useEffect, useState } from 'react';
import Login from "./Login";

const Navbar = () => {
  const [theme, setTheme] = useState(
    localStorage.getItem("theme") ? localStorage.getItem("theme") : "light"
  );

  const element = document.documentElement;

  useEffect(() => {
    if (theme === "dark") {
      element.classList.add("dark");
      localStorage.setItem("theme", "dark");
      document.body.classList.add("dark");
    } else {
      element.classList.remove("dark");
      localStorage.setItem("theme", "light");
      document.body.classList.remove("dark");
    }
  }, [theme]);

  const [sticky, setsticky] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setsticky(window.scrollY > 0);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navbaritems = (
    <>
      <li><a href='/'>Home</a></li>
      <li><a href='/Course'>Course</a></li>
      <li><a href='/Contact'>Contact</a></li>
      <li><a href='/About'>About</a></li>
    </>
  );

  return (
    <>
      <div
        className={`${
          sticky
            ? "sticky-navbar shadow-sm bg-base-200 duration-300 transition-all ease-in-out"
            : ""
        } fixed top-0 left-0 w-full h-20 flex items-center dark:bg-slate-800 dark:text-white z-50 bg-gray-900 md:px-20 px-4`}
      >
        <div className="navbar w-full">
          <div className="navbar-start">
            <div className="dropdown">
              <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h8m-8 6h16"
                  />
                </svg>
              </div>

              <ul
                tabIndex={-1}
                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
              >
                {navbaritems}
              </ul>
            </div>

            <a className="btn btn-ghost text-2xl font-bold cursor-pointer">benicobook</a>
          </div>

          <div className="navbar-end space-x-3">
            <div className="navbar-center hidden lg:flex">
              <ul className="menu menu-horizontal px-1">
                {navbaritems}
              </ul>
            </div>

            <div className='hidden md:block cursor-pointer'>
              <label className="input">
                <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
                  <g
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    strokeWidth="2.5"
                    fill="none"
                    stroke="currentColor"
                  >
                    <circle cx="11" cy="11" r="8"></circle>
                    <path d="m21 21-4.3-4.3"></path>
                  </g>
                </svg>
                <input type="search" className="grow" placeholder="Search" />
                <kbd className="kbd kbd-sm">⌘</kbd>
                <kbd className="kbd kbd-sm">K</kbd>
              </label>
            </div>

            <div>
              <label className="swap swap-rotate">
                <input type="checkbox" className="theme-controller" />

                <svg
                  className="swap-off h-8 w-8 fill-current"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
                >
                  <path d="M5.64 17l-.71.71a1 1 0 0 0 1.41 1.41l.71-.71A1 1 0 0 0 5.64 17zm-.71-5H3a1 1 0 0 0 0 2h1.93a1 1 0 0 0 0-2zM12 3a1 1 0 0 0-1 1v1.93a1 1 0 0 0 2 0V4a1 1 0 0 0-1-1zm7.05 3.64a1 1 0 0 0-1.41-1.41l-.71.71a1 1 0 0 0 1.41 1.41zm-2.34 11.62l.71.71a1 1 0 0 0 1.41-1.41l-.71-.71a1 1 0 1 0-1.41 1.41zM12 6.5A5.5 5.5 0 1 0 17.5 12 5.51 5.51 0 0 0 12 6.5zm0 9a3.5 3.5 0 1 1 3.5-3.5A3.5 3.5 0 0 1 12 15.5z" />
                </svg>

                <svg
                  className="swap-on h-8 w-8 fill-current"
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  onClick={() => setTheme(theme === "light" ? "dark" : "light")}
                >
                  <path d="M21.64 13a1 1 0 0 0-1.05-.14 8.05 8.05 0 0 1-3.37.73A8.15 8.15 0 0 1 9.08 5.49a8.59 8.59 0 0 1 .25-2A1 1 0 0 0 8 2.36 10.14 10.14 0 1 0 22 14.05a1 1 0 0 0-.36-1.05z" />
                </svg>
              </label>
            </div>

            <div className='p-4'>
              <button
                className="btn"
                onClick={() => document.getElementById("my_modal_3").showModal()}
              >
              
              </button>

              <Login />
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default Navbar;
