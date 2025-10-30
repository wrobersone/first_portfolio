"use client";

import { useState } from "react";
import Link from "next/link";
import { BiMenu } from "react-icons/bi";

const Navbar = () => {
  const [openMenu, setOpenMenu] = useState(false);

  const handleMenuToggle = () => setOpenMenu(!openMenu);
  const handleLinkClick = () => setOpenMenu(false);

  return (
    <header className="fixed top-0 w-full bg-black border-b border-gray-400 border-opacity-25 z-50">
      <nav className="max-w-7xl mx-auto py-6 px-6 lg:px-32 flex items-center justify-between text-white">
        {/* Logo / Home link */}
        <Link
          href="#about"
          className="text-xl md:text-2xl font-bold bg-gradient-to-t from-slate-300 via-gray-200 to-gray-100 text-transparent bg-clip-text hover:scale-110 transition-all duration-300 uppercase"
        >
          William Wesley
        </Link>

        {/* Desktop Nav Links */}
        <ul className="hidden md:flex gap-10">
          <li className="opacity-70 hover:opacity-100 text-sm transition-opacity duration-300">
            <Link href="#about" scroll={false}>
              About
            </Link>
          </li>
          <li className="opacity-70 hover:opacity-100 text-sm transition-opacity duration-300">
            <Link href="/projects" scroll={false}>
              Projects
            </Link>
          </li>
          <li className="opacity-70 hover:opacity-100 text-sm transition-opacity duration-300">
            <Link href="#contact" scroll={false}>
              Contact
            </Link>
          </li>
        </ul>

        {/* Mobile Menu Button */}
        <button className="md:hidden" onClick={handleMenuToggle}>
          <BiMenu className="text-3xl" />
        </button>

        {/* Mobile Menu */}
        {openMenu && (
          <ul className="md:hidden absolute top-16 left-0 right-0 bg-black/90 border-b border-gray-800 space-y-5 py-16 text-center transition-all duration-300">
            <li className="group px-10 opacity-80 hover:opacity-100 transition-opacity">
              <Link href="#about" scroll={false} onClick={handleLinkClick}>
                About
              </Link>
            </li>
            <li className="group px-10 opacity-80 hover:opacity-100 transition-opacity">
              <Link href="#projects" scroll={false} onClick={handleLinkClick}>
                Projects
              </Link>
            </li>
            <li className="group px-10 opacity-80 hover:opacity-100 transition-opacity">
              <Link href="#contact" scroll={false} onClick={handleLinkClick}>
                Contact
              </Link>
            </li>
          </ul>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
