"use client";

import Link from "next/link";
import "./navbar/navbar.scss";
import { usePathname } from "next/navigation";
import { useState } from "react";

const workPaths = [
  "/pages/works",
  "/software",
  "/ai-systems",
  "/mc-hosting",
  "/acting-modeling",
];

export function NavBar() {
  const currentPath = usePathname();
  const [openMenu, setMenu] = useState<boolean>(false);

  const navList = [
    { name: "Work", path: "/software", matchPaths: workPaths },
    { name: "About", path: "/pages/about", matchPaths: ["/pages/about"] },
    { name: "Contact", path: "/pages/contact", matchPaths: ["/pages/contact"] },
  ];

  const isActive = (matchPaths: string[]) => matchPaths.includes(currentPath);

  return (
    <>
      <nav className="navbar" aria-label="Main Navigation">
        <div className="mainpage">
          <Link className="marchtanu" href="/" onClick={() => setMenu(false)}>
            MarchTanu
          </Link>
        </div>

        <button
          type="button"
          className="menu"
          aria-expanded={openMenu}
          aria-controls="mobile-nav-menu"
          aria-label={openMenu ? "Close navigation menu" : "Open navigation menu"}
          onClick={() => setMenu(!openMenu)}
        >
          <span className="menu-label">{openMenu ? "Close" : "Menu"}</span>
          <i className={`bi ${openMenu ? "bi-x-lg" : "bi-list"}`} aria-hidden="true"></i>
        </button>

        <div id="mobile-nav-menu" className={`nav_dropdown_${openMenu}`}>
          {navList.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              onClick={() => setMenu(false)}
              className={isActive(item.matchPaths) ? "items active" : "items"}
            >
              {item.name}
            </Link>
          ))}
        </div>

        <div className="navlist">
          {navList.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              className={isActive(item.matchPaths) ? "items active" : "items"}
            >
              {item.name}
            </Link>
          ))}
        </div>
      </nav>
      {openMenu && <div className="nav_dropdown_bg" onClick={() => setMenu(false)} />}
    </>
  );
}

export default NavBar;
