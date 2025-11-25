'use client';
import Section from "../../components/Section";
import { useState } from "react";
import { FaLaptopCode, FaUsers, FaProjectDiagram, FaGraduationCap } from "react-icons/fa";

// Stage Data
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
            "Week 1: Building a basic website using HTML & CSS + project review.",
            "Week 2: Project presentation and submission."
        ]
    },
    {
        title: "Stage 3 – Technology Exploration & Stack Selection (1 Week)",
        details: [
            "Introductory classes on different tech stacks (Web, Mobile, Backend, etc.)",
            "Stack Selection: Students choose their preferred stack."
        ]
    },
    {
        title: "Stage 4 – Foundation in Selected Stack (Max. 2 Weeks)",
        details: [
            "Learn basic concepts and structure of chosen framework.",
            "Progress reviewed through mini-assessments."
        ]
    },
    {
        title: "Stage 5 – Advanced Study + Basic Project (Max. 3 Weeks)",
        details: [
            "Deep dive into chosen stack.",
            "Build and submit a basic project for review."
        ]
    },
    {
        title: "Stage 6 – Cloned Project (Max. 2 Weeks)",
        details: [
            "Work on a clone project (replicating a real-world app/website).",
            "Apply industry-level coding practices."
        ]
    },
    {
        title: "Stage 7 – Advanced Project with Hosting (Max. 3 Weeks)",
        details: [
            "Develop a full-fledged advanced project.",
            "Learn deployment & hosting (showcasing project online).",
            "Final presentation and evaluation."
        ]
    }
];

export default function ProgramPage() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const toggleStage = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <main className="min-h-screen bg-black text-white py-12 px-4 md:px-8 space-y-10"> {/* Reduced spacing */}

            {/* Hero Section */}
            <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center bg-clip-text text-transparent bg-gradient-to-r from-cyan-500 to-blue-600 tracking-tight"> {/* Better UI */}
                Devoc Program Structure
            </h1>

            {/* Learning Journey Section */}
            <Section title="Learning Journey" className="mb-4"> {/* Reduced margin */}
                <ul className="list-disc list-inside text-lg text-gray-300 leading-relaxed"> {/* Better readability */}
                    <li>Introductory Training</li>
                    <li>Hands-on Workshops</li>
                    <li>Guided Projects</li>
                    <li>Soft Skills Development</li>
                    <li>Career Preparation</li>
                </ul>
            </Section>

            {/* Program Phases Section */}
            <Section title="Program Phases" className="mb-4">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4"> {/* Reduced gap */}
                    {stages.map((stage, index) => (
                        <div key={index} className="bg-[#012b4a] p-4 rounded-xl shadow-md hover:shadow-2xl hover:bg-[#01395f] transition-all duration-300"> {/* Better UI */}
                            <button
                                onClick={() => toggleStage(index)}
                                className="w-full text-left text-lg font-semibold text-cyan-300 hover:text-white transition"
                            >
                                {stage.title}
                            </button>
                            <div
                                className={`overflow-hidden transition-all duration-500 ease-in-out ${openIndex === index ? "max-h-96 py-3" : "max-h-0"}`}
                            >
                                <ul className="pl-6 pr-4 text-gray-300 list-disc space-y-1 text-sm"> {/* Reduced spacing */}
                                    {stage.details.map((detail, i) => (
                                        <li key={i}>{detail}</li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                    ))}
                </div>
            </Section>

            {/* Mode of Learning */}
            <Section title="Mode of Learning" className="mb-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4"> {/* Reduced gap */}
                    <div className="bg-[#012b4a] p-5 rounded-xl shadow-md hover:shadow-2xl transition-all flex items-center gap-4 hover:bg-[#01395f]">
                        <FaLaptopCode className="text-cyan-400 text-3xl" />
                        <div>
                            <h2 className="text-xl font-semibold text-cyan-300">Hybrid Learning</h2>
                            <p className="text-gray-300 text-sm">Combination of online & offline classes, workshops, and self-learning.</p>
                        </div>
                    </div>
                    <div className="bg-[#012b4a] p-5 rounded-xl shadow-md hover:shadow-2xl transition-all flex items-center gap-4 hover:bg-[#01395f]">
                        <FaUsers className="text-cyan-400 text-3xl" />
                        <div>
                            <h2 className="text-xl font-semibold text-cyan-300">Flexible Duration</h2>
                            <p className="text-gray-300 text-sm">Progress at your own pace, moving stage by stage.</p>
                        </div>
                    </div>
                </div>
            </Section>

            {/* Additional Information */}
            <Section title="Additional Information" className="mb-4">
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4"> {/* Reduced gap */}
                    {[
                        { icon: <FaGraduationCap className="text-cyan-400 text-3xl" />, title: "Pre-Fumigation Classes", desc: "₹500 per week (optional prep classes)" },
                        { icon: <FaProjectDiagram className="text-cyan-400 text-3xl" />, title: "Caution Deposit", desc: "Refundable upon course completion" },
                        { icon: <FaLaptopCode className="text-cyan-400 text-3xl" />, title: "GitHub & Soft Skills", desc: "Learn version control, communication, and teamwork." },
                        { icon: <FaUsers className="text-cyan-400 text-3xl" />, title: "Mock Interviews", desc: "Prepare students for real job scenarios." }
                    ].map((card, idx) => (
                        <div key={idx} className="bg-[#012b4a] p-5 rounded-xl shadow-md hover:shadow-2xl transition-all flex items-center gap-4 hover:bg-[#01395f]">
                            {card.icon}
                            <div>
                                <h3 className="text-lg font-semibold text-cyan-300">{card.title}</h3>
                                <p className="text-gray-300 text-sm">{card.desc}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </Section>

        </main>
    );
}
