import { Menu, X } from "lucide-react";
import React, { useState } from "react";

const navData = [
  {
    id: 1,
    name: "Home",
    path: "/",
  },
  {
    id: 2,
    name: "About Us",
    path: "/about",
  },
  {
    id: 3,
    name: "Services",
    path: "/services",
  },
  {
    id: 4,
    name: "Blog",
    path: "/blog",
  },
  {
    id: 5,
    name: "Contact",
    path: "/contact",
  },
];

const NavBar = () => {
  const [open, setOpen] = useState(false);

  const links =navData.map((rout) => (
          <li key={rout.id} className="md:mr-10 px-4 hover:bg-amber-500">
            <a href={rout.name}>{rout.name}</a>
          </li>
        ))

  return (
    <nav className="flex justify-between mx-10">
      <span className="flex" onClick={() => setOpen(!open)}>
        {open ? (
          <X className="md:hidden"></X>
        ) : (
          <Menu className="md:hidden"></Menu>
        )}
        <ul className={`md:hidden absolute duration-1000 
        ${open ? 'top-8' : '-top-40'}
        text-black bg-amber-200`}>
            {links}
        </ul>
        <h3 className="ml-5">My NavBar</h3>
      </span>
      <ul className="md:flex hidden">
        {
            links
        }
      </ul>
      <button>Sign In</button>
    </nav>
  );
};

export default NavBar;
