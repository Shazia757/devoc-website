'use client';

import { useState } from "react";

export default function RegisterPage() {
    const [fullName, setFullName] = useState("");
    const [email, setEmail] = useState("");
    const [department, setDepartment] = useState("");
    const [message, setMessage] = useState("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();

        try {
            const res = await fetch("/api/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ fullName, email, department }),
            });

            const data = await res.json();

            if (res.ok) {
                setMessage("Registration successful!");
                setFullName("");
                setEmail("");
                setDepartment("");
            } else {
                setMessage(data.message || "Something went wrong.");
            }
        } catch (err) {
            setMessage("Error submitting registration.");
        }
    };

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
                    onSubmit={handleSubmit}
                    className="bg-white/5 backdrop-blur-lg border border-white/10 p-10 rounded-2xl shadow-2xl space-y-6"
                >

                    <div>
                        <label className="block text-sm mb-2 text-gray-300">Full Name</label>
                        <input
                            type="text"
                            value={fullName}
                            onChange={(e) => setFullName(e.target.value)}
                            className="w-full px-4 py-3 bg-[#0c1624] border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/40"
                            placeholder="Enter your name"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm mb-2 text-gray-300">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full px-4 py-3 bg-[#0c1624] border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/40"
                            placeholder="Enter your email address"
                            required
                        />
                    </div>

                    <div>
                        <label className="block text-sm mb-2 text-gray-300">Department</label>
                        <input
                            type="text"
                            value={department}
                            onChange={(e) => setDepartment(e.target.value)}
                            className="w-full px-4 py-3 bg-[#0c1624] border border-white/10 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-white/40"
                            placeholder="Computer Science, Economics, etc."
                            required
                        />
                    </div>

                    <button className="w-full bg-white text-black py-3 rounded-lg font-semibold hover:bg-gray-200 transition shadow-md">
                        Submit Registration
                    </button>

                    {message && (
                        <p className="text-center text-green-400 mt-2">{message}</p>
                    )}
                </form>
            </section>
        </main>
    );
}
