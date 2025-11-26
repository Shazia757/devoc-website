'use client';

import { useState } from "react";

export default function RegisterPage() {
 

    return (
        <main className="min-h-screen bg-gradient-to-b from-[#020617] via-[#0f1c33] to-[#1a2f4f] 
                     text-white py-24 px-6 flex flex-col items-center">

            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center tracking-tight">
                Register for Devoc
            </h1>

            <p className="text-gray-300 max-w-xl text-center mb-10 text-lg">
                Join an empowering program designed to take you from beginner to confident developer.
            </p>

            <section className="w-full max-w-xl">
                <form
                    className="bg-white/5 backdrop-blur-lg border border-white/10 p-10 rounded-2xl shadow-2xl space-y-6"
                >

                    <div>
                        <label className="block text-sm mb-2 text-gray-300">Full Name</label>
                        <input
                            type="text"
                            className="w-full px-4 py-3 bg-[#0c1624] border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/40"
                            placeholder="Enter your name"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm mb-2 text-gray-300">Email</label>
                        <input
                            type="email"
                            className="w-full px-4 py-3 bg-[#0c1624] border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/40"
                            placeholder="Enter your email address"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm mb-2 text-gray-300">Department</label>
                        <input
                            type="text"
                            className="w-full px-4 py-3 bg-[#0c1624] border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/40"
                            placeholder="Computer Science, Economics, etc."
                            required
                        />
                    </div>

                    <button className="w-full bg-white text-black py-3 rounded-lg font-semibold hover:bg-gray-200 transition shadow-md">
                        Submit Registration
                    </button>

                </form>
            </section>
        </main>
    );
}
