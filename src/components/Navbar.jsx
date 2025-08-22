import React, { useEffect, useRef, useState } from 'react'
import logo from "../assets/cl-logo.png"
import { IoMenuSharp } from "react-icons/io5";
import { IoMdClose } from "react-icons/io";
import { Navlink } from './Navlink';

export default function Navbar() {
    const [isOpen, setisOpen] = useState(false)
    const sidebarRef = useRef(null)

    const toggleNavbar = () => setisOpen(!isOpen)

    // Close sidebar on outside click

useEffect(()=>{

 if (!isOpen) return;

        function handleClickOutside(event) {
            if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
                setisOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    
},[isOpen])

    return (
        <>
            <div className='flex justify-between px-10 bg-gray-800 text-white items-center'>
                {/* logo */}
                <div>
                    <img src={logo} className='w-10 h-10 md:w-16 md:h-16' alt="logo" />
                </div>

                {/* links */}
                <div className='hidden md:flex gap-5 items-baseline'>
                    <Navlink />
                </div>

                {/* button */}
                <div className='cursor-pointer block md:hidden' onClick={toggleNavbar}>
                    <IoMenuSharp size={30} />
                </div>
            </div>
            {/* links */}

            <div
                ref={sidebarRef}
                className={`fixed top-0 right-0 p-5 h-full w-2/3 bg-gray-800 text-white flex flex-col  gap-5 pb-3 transition-all duration-300 ${isOpen ? "translate-x-0" : "translate-x-full"
                    }`}>
                <div className='flex'>
                    <IoMdClose size={30} onClick={toggleNavbar} className='cursor-pointer' />
                </div>
                <Navlink toggleNavbar={toggleNavbar} />
            </div>

        </>
    )
}
