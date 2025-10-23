import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FaBagShopping } from "react-icons/fa6";
import { FaBars } from "react-icons/fa";

const navItems = [
    { path: '/', label: "Furniture" },
    { path: '/shop', label: "Shop" },
    { path: '/about', label: "About" },
    { path: '/contact', label: "Contact" }
]

const NavItems = () => {
    return (
        <ul className='flex flex-col md:flex-row  gap-6'>
            {
                navItems.map((item, index) =>
                    <li key={index} >
                        <NavLink to={item.path} 
                         className={({ isActive }) =>
                                isActive ?
                                    "text-[#E58411]" :
                                    "hover:text-[#E58411]"
                            }
                        >{item.label}</NavLink>                  
                    </li>
                )
            }
        </ul>
    )
}


const Navbar = () => {
    return (
        <div>
            <header>
                <nav className='max-w-screen-2xl container mx-auto  flex justify-between items-center py-6 px-5'>
                    {/* logo */}
                    <h1>Pranto</h1>

                    {/* hamburger for mobile device*/}
                    <div className='md:hidden  cursor-pointer'>
                            <FaBars />
                    </div>

                    {/* items */}
                    <div className='hidden md:flex'>
                        <NavItems></NavItems>
                    </div>

                    {/* cart */}
                    <div className='hidden md:block relative'>
                        <FaBagShopping className='h-8 '/> 
                        <sup className='absoulate -top-6 bg-[#E58411] text-white rounded-full w-4 h-4 -right-3 flex justify-center items-center text-xs'>0</sup>
                    </div>
                </nav>
            </header>
        </div>
    );
};

export default Navbar;