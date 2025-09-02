import React from "react";
import { navlinks } from "../constance";

const Navbar = () => {
  return (
    <header className="max-w-[1024px] container mx-auto  z-10 w-full py-2  mb-0 px-4 ">
      <nav className=" flex  justify-between items-center ">
        <div className=" font-bold text-2xl ">LumLum </div>
        <div className=" gap-10 md:flex  font-bold text-gray-800 hidden  ">
          {navlinks.map((link) => (
            <a href="/">{link.name}</a>
          ))}
        </div>
      </nav>
    </header>
  );
};

export default Navbar;
