"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
    const [open, setOpen] = useState(false);

    // Function to handle mobile menu item click
    const handleMobileMenuClick = () => {
        setOpen(false); // Close the menu after clicking a link
    };

    return (
        <nav className="w-full bg-black border-b border-white/10 px-6 py-4">
            <div className="max-w-6xl mx-auto flex items-center justify-between">
                {/* Logo */}
                <Link href="/" className="text-2xl font-bold tracking-wide text-white">
                    Devoc
                </Link>

                {/* Desktop Menu */}
                <div className="hidden md:flex items-center gap-8">
                    <div className="flex items-center gap-6 text-gray-300">
                        <Link href="/#about" className="hover:text-cyan-400 transition">
                            About
                        </Link>
                        <Link href="/program" className="hover:text-cyan-400 transition">
                            Program
                        </Link>

                        <Link href="/contact" className="hover:text-cyan-400 transition">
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
                    className="md:hidden text-gray-300 hover:text-cyan-400 transition text-2xl"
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
                    <Link href="/#about" className="text-gray-300 hover:text-cyan-400 transition" onClick={handleMobileMenuClick}>
                        About
                    </Link>
                    <Link href="/program" className="text-gray-300 hover:text-cyan-400 transition" onClick={handleMobileMenuClick}>
                        Program
                    </Link>

                    <Link href="/contact" className="text-gray-300 hover:text-cyan-400 transition" onClick={handleMobileMenuClick}>
                        Contact Us
                    </Link>
                    <Link
                        href="/register"
                        className="bg-cyan-400 text-black px-4 py-2 rounded-md font-semibold w-max hover:bg-cyan-300 transition"
                        onClick={handleMobileMenuClick}
                    >
                        Register
                    </Link>
                </div>
            </div>
        </nav>
    );
}
