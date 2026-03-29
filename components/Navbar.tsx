"use client";
import Link from "next/link";
import Image from "next/image";
import { FaGithub, FaLinkedin, FaTwitter } from "react-icons/fa";
import { HiMenu, HiX } from "react-icons/hi";
import { useState } from "react";

const Navbar = () => {
    //use state to make hamburger menu on mobile
    const [open, setOpen] = useState(false)
  return (
    <nav className="w-full px-6 py-2  flex justify-between items-center gap-10 md:flex md:items-center md:justify-between text-xl">
        <div >
            <Link href="/" className=" flex items-center">
            <Image
                src="/My_logo.png"
                alt="Logo"
                width={100}    
                height={100}            
                className="w-22 h-22"
            />
        </Link>
        </div>
        
      
      <div className=" hidden md:flex gap-25">
        <Link href="/">Home</Link>
        <Link href="/about">About</Link>
        <Link href="/projects">Projects</Link>
        <Link href="/contact">Contact</Link>
      </div>

        <div className="hidden md:flex gap-5 text-2xl">
            <a
            href="https://github.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F79AAF] transition hover:scale-110"
            >
            <FaGithub />
            </a>

            <a
            href="https://linkedin.com/in/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F79AAF] transition hover:scale-110"
            >
            <FaLinkedin />
            </a>

            <a
            href="https://twitter.com/yourusername"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#F79AAF] transition hover:scale-110"
            >
            <FaTwitter />
            </a>
        </div>

    {/* this button will be seen only on moble it is a toggle button */}
        <button className="md:hidden text-3xl z-10 relative" onClick={()=>setOpen(!open)}>
            {open ? <HiX /> : <HiMenu  />}
        </button>
        {/* this section is hamburger menyu content */ }
                <div className={`fixed inset-0 px-10 py-20 w-full bg-neutral-900 flex flex-col gap-20 md:hidden  transform transition-all duration-800 ease-in-out ${
                    open ? "translate-x-0 opacity-100":"translate-x-full opacity-0 pointer-events-none"
                }`}>
                    <div className="flex flex-col gap-20 ">
                    <Link href="/" onClick={()=>setOpen(false)}>Home</Link>
                    <Link href="/about" onClick={()=>setOpen(false)}>About</Link>
                    <Link href="/projects" onClick={()=>setOpen(false)}>Projects</Link>
                    <Link href="/contact" onClick={()=>setOpen(false)}>Contact</Link>
                </div>

                <div className="flex gap-5 text-2xl">
                        <a
                        href="https://github.com/yourusername"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#F79AAF] transition hover:scale-110"
                        >
                        <FaGithub />
                        </a>

                        <a
                        href="https://linkedin.com/in/yourusername"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#F79AAF] transition hover:scale-110"
                        >
                        <FaLinkedin />
                        </a>

                        <a
                        href="https://twitter.com/yourusername"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#F79AAF] transition hover:scale-110"
                        >
                        <FaTwitter />
                        </a>
                    </div>

                </div>
                
                
            


    </nav>
  );
}

export default Navbar
