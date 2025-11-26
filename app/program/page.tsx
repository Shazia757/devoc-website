'use client';

import Section from "../../components/Section";
import { useState } from "react";
import { FaLaptopCode, FaUsers, FaProjectDiagram, FaGraduationCap } from "react-icons/fa";

const stages = [
    {
        title: "Stage 1 – Fumigation (2 Weeks)",
        details: [
            "Screening and foundation-building.",
            "Short tests + evaluations to ensure quality selection."
        ]
    },
    {
        title: "Stage 2 – Basic Website Development (2 Weeks)",
        details: [
            "Week 1: Build website using HTML & CSS + evaluation.",
            "Week 2: Presentation and submission."
        ]
    },
    {
        title: "Stage 3 – Technology Exploration (1 Week)",
        details: [
            "Learn about different tech stacks.",
            "Choose your preferred stack."
        ]
    },
    {
        title: "Stage 4 – Foundation in Selected Stack (2 Weeks)",
        details: [
            "Learn the fundamentals of chosen framework.",
            "Progress reviewed through mini-assessments."
        ]
    },
    {
        title: "Stage 5 – Advanced Study + Basic Project (3 Weeks)",
        details: [
            "Deep dive into chosen stack.",
            "Build and submit a basic project."
        ]
    },
    {
        title: "Stage 6 – Cloned Project (2 Weeks)",
        details: [
            "Work on a real-world clone project.",
            "Apply industry-level coding practices."
        ]
    },
    {
        title: "Stage 7 – Advanced Project & Hosting (3 Weeks)",
        details: [
            "Develop a full-fledged advanced project.",
            "Learn hosting & deployment.",
            "Final presentation + evaluation."
        ]
    }
];

export default function ProgramPage() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleStage = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <main className="min-h-screen 
    bg-gradient-to-b from-[#020617] via-[#0a1a2d] to-[#0f223a] 
    text-slate-200 py-16 px-4 md:px-10 space-y-16">


            {/* Title */}
            <h1 className="text-4xl md:text-5xl font-bold text-center 
                           bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
                Devoc Program Structure
            </h1>

            {/* Learning Journey */}
            <Section title="Learning Journey">
                <ul className="list-disc list-inside text-lg text-slate-300 leading-relaxed space-y-1">
                    <li>Introductory Training</li>
                    <li>Hands-on Workshops</li>
                    <li>Guided Projects</li>
                    <li>Soft Skills Development</li>
                    <li>Career Preparation</li>
                </ul>
            </Section>

            {/* TIMELINE */}
            <Section title="Program Phases">
                <div className="relative">
                    {/* Center Line */}
                    <div className="absolute left-1/2 top-0 h-full w-[2px] bg-slate-600/40 transform -translate-x-1/2"></div>

                    <div className="space-y-16">
                        {stages.map((stage, index) => {
                            const isLeft = index % 2 === 0;

                            return (
                                <div key={index} className="relative grid grid-cols-2 gap-4">

                                    {/* LEFT SIDE */}
                                    <div className={`${isLeft ? "pr-8 text-right" : ""}`}>
                                        {isLeft && (
                                            <>
                                                <button
                                                    onClick={() => toggleStage(index)}
                                                    className="text-lg font-semibold text-slate-200 hover:text-white transition"
                                                >
                                                    {stage.title}
                                                </button>

                                                <div className={`overflow-hidden transition-all duration-500 
                                                    ${openIndex === index ? "max-h-96 py-3" : "max-h-0"}`}>
                                                    <ul className="text-slate-400 list-disc space-y-1 text-sm inline-block text-left">
                                                        {stage.details.map((d, i) => (
                                                            <li key={i}>{d}</li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            </>
                                        )}
                                    </div>

                                    {/* RIGHT SIDE */}
                                    <div className={`${!isLeft ? "pl-8" : ""}`}>
                                        {!isLeft && (
                                            <>
                                                <button
                                                    onClick={() => toggleStage(index)}
                                                    className="text-lg font-semibold text-slate-200 hover:text-white transition"
                                                >
                                                    {stage.title}
                                                </button>

                                                <div className={`overflow-hidden transition-all duration-500 
                                                    ${openIndex === index ? "max-h-96 py-3" : "max-h-0"}`}>
                                                    <ul className="text-slate-400 list-disc space-y-1 text-sm">
                                                        {stage.details.map((d, i) => (
                                                            <li key={i}>{d}</li>
                                                        ))}
                                                    </ul>
                                                </div>
                                            </>
                                        )}
                                    </div>

                                    {/* DOT */}
                                    <div className="absolute left-1/2 -translate-x-1/2">
                                        <span className="w-5 h-5 bg-slate-300 rounded-full border-[3px] border-black shadow-xl block"></span>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </Section>

            {/* MODE OF LEARNING */}
            <Section title="Mode of Learning">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {[
                        {
                            icon: <FaLaptopCode className="text-slate-300 text-3xl" />,
                            title: "Hybrid Learning",
                            desc: "Online & offline classes + workshops."
                        },
                        {
                            icon: <FaUsers className="text-slate-300 text-3xl" />,
                            title: "Flexible Duration",
                            desc: "Progress at your own pace."
                        },
                    ].map((item, index) => (
                        <div
                            key={index}
                            className="bg-[#0F172A]/70 backdrop-blur-md p-6 rounded-xl border border-white/10
                                       shadow-lg hover:shadow-2xl transition-all flex items-center gap-4 hover:bg-[#1E293B]/60"
                        >
                            {item.icon}
                            <div>
                                <h2 className="text-xl font-semibold text-white">{item.title}</h2>
                                <p className="text-slate-400 text-sm">{item.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </Section>

            {/* ADDITIONAL INFO */}
            <Section title="Additional Information">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {[
                        {
                            icon: <FaGraduationCap className="text-slate-300 text-3xl" />,
                            title: "Pre-Fumigation Classes",
                            desc: "₹500 per week (optional)."
                        },
                        {
                            icon: <FaProjectDiagram className="text-slate-300 text-3xl" />,
                            title: "Caution Deposit",
                            desc: "Refundable after course completion."
                        },
                        {
                            icon: <FaLaptopCode className="text-slate-300 text-3xl" />,
                            title: "GitHub & Soft Skills",
                            desc: "Learn version control + communication."
                        },
                        {
                            icon: <FaUsers className="text-slate-300 text-3xl" />,
                            title: "Mock Interviews",
                            desc: "Realistic interview practice."
                        }
                    ].map((card, idx) => (
                        <div
                            key={idx}
                            className="bg-[#0F172A]/70 backdrop-blur-md p-6 rounded-xl border border-white/10 
                                       shadow-lg hover:shadow-2xl transition-all flex items-center gap-4 hover:bg-[#1E293B]/60"
                        >
                            {card.icon}
                            <div>
                                <h3 className="text-lg font-semibold text-white">{card.title}</h3>
                                <p className="text-slate-400 text-sm">{card.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </Section>
        </main>
    );
}
