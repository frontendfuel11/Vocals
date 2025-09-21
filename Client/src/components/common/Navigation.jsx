import React from "react";
import { LuMenu, LuSearch } from "react-icons/lu";
import {links} from "../data/Navlink";
import { Link } from "react-router-dom";
import Dropdown from "./Dropdown";

const Navigation = () => {
  return (
    <div className="h-20 w-full bg-white  flex items-center  justify-between px-10 font-lato">
      <div className="flex items-center gap-5 ">
        <h1 className="text-sky text-4xl uppercase">Ora</h1>
        <div className="flex items-center  gap-5 px-4 py-2 h-15 w-100 bg-gray rounded-xl">
          <LuSearch className="flex items-center justify-center text-darkSky text-lg" />
          <input
            type="text"
            placeholder="search people"
            className="text-subtext placeholder:text-subtext text-lg border-none outline-none placeholder:capitalize"
          />
        </div>
      </div>
      <div className="flex items-center gap-10">
        <ul className="flex items-center gap-8 capitalize text-subtext">
          {links.map((link, i) => (
            <Link key={i}>
              <li>{link.name}</li>
            </Link>
          ))}
        </ul>
        <div className="flex items-center justify-center p-1.5 bg-sky rounded-sm cursor-pointer">
          <LuMenu className="text-darkSky text-2xl"/>
          <Dropdown/>
        </div>
      </div>
    </div>
  );
};

export default Navigation;
