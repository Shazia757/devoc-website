'use client';
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
    const [open, setOpen] = useState(false);

    const handleMobileMenuClick = () => {
        setOpen(false);
    };

    return (
        <nav className="w-full bg-[#0b1120] border-b border-white/10 
px-6 py-6 sticky top-0 z-50 transition-all">





            <div className="max-w-6xl mx-auto flex items-center justify-between">

                {/* Logo */}
                <Link href="/" className="flex items-center">
                    <Image
                        src="/images/devoc.jpg"          // <-- place your image in /public/logo.png
                        alt="Logo"
                        width={48}               // display size, adjust as needed
                        height={48}
                        className="object-contain mix-blend-screen opacity-95  hover:opacity-100 transition"
                        priority
                    />
                </Link>


                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    <div className="flex items-center gap-6 text-gray-300">
                        <Link href="/#about" className="relative hover:text-gray-100 transition after:absolute after:left-0 after:-bottom-1 
           after:h-[2px] after:w-0 after:bg-gray-100 after:transition-all hover:after:w-full">
                            About
                        </Link>
                        <Link href="/program" className="relative hover:text-gray-100 transition after:absolute after:left-0 after:-bottom-1 
           after:h-[2px] after:w-0 after:bg-gray-100 after:transition-all hover:after:w-full">
                            Program
                        </Link>

                        <Link href="/contact" className="relative hover:text-gray-100 transition after:absolute after:left-0 after:-bottom-1 
           after:h-[2px] after:w-0 after:bg-gray-100 after:transition-all hover:after:w-full">
                            Contact
                        </Link>
                    </div>

                    {/* Register Button */}
                    <Link
                        href="/register"
                        className="bg-gray-100 text-black px-5 py-2 rounded-md font-semibold hover:bg-gray-200 transition"
                    >
                        Register
                    </Link>
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden text-gray-300 hover:text-gray-100 transition text-2xl"
                    onClick={() => setOpen(!open)}
                >
                    ☰
                </button>
            </div>

            {/* Mobile Menu */}
            <div
                className={`md:hidden overflow-hidden transition-all duration-500 ease-in-out ${open ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
                    }`}
            >
                <div className="flex flex-col gap-4 px-6 py-4 bg-black border-t border-white/10">
                    <Link href="/#about" className="text-gray-300 hover:text-gray-100 transition" onClick={handleMobileMenuClick}>
                        About
                    </Link>
                    <Link href="/program" className="text-gray-300 hover:text-gray-100 transition" onClick={handleMobileMenuClick}>
                        Program
                    </Link>

                    <Link href="/contact" className="text-gray-300 hover:text-gray-100 transition" onClick={handleMobileMenuClick}>
                        Contact Us
                    </Link>
                    <Link
                        href="/register"
                        className="bg-white text-black px-5 py-2 rounded-md font-semibold 
  hover:bg-gray-200 transition shadow-sm"
                        onClick={handleMobileMenuClick}
                    >
                        Register
                    </Link>
                </div>
            </div>
        </nav>
    );
}
