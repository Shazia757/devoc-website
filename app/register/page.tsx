import Link from "next/link";

export default function RegisterPage() {
    return (
        <main className="bg-black text-white">

            {/* HERO SECTION */}
            <section className="flex flex-col justify-center items-center text-center py-32 px-6 bg-gradient-to-b from-[#001e3c] via-[#003366] to-[#006699]">
                <h1 className="text-5xl md:text-6xl font-bold mb-6">
                    Register for Devoc
                </h1>
                <p className="text-gray-200 max-w-2xl mb-12 text-lg md:text-xl">
                    Join an empowering program designed to take you from beginner to
                    confident developer. Fill out the form below to begin your journey.
                </p>
            </section>

            {/* REGISTRATION FORM */}
            <section className="flex justify-center px-6 -mt-16">
                <form className="bg-[#00264d] bg-gradient-to-br from-[#00264d] to-[#004080] p-10 rounded-xl shadow-xl w-full max-w-xl space-y-6">

                    <div>
                        <label className="block text-sm mb-2">Full Name</label>
                        <input
                            type="text"
                            className="w-full px-4 py-3 bg-black border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
                            placeholder="John Doe"
                        />
                    </div>

                    <div>
                        <label className="block text-sm mb-2">Email</label>
                        <input
                            type="email"
                            className="w-full px-4 py-3 bg-black border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
                            placeholder="example@college.edu"
                        />
                    </div>

                    <div>
                        <label className="block text-sm mb-2">Department</label>
                        <input
                            type="text"
                            className="w-full px-4 py-3 bg-black border border-gray-700 rounded-lg text-white focus:outline-none focus:ring-2 focus:ring-cyan-400"
                            placeholder="Computer Science, Economics, etc."
                        />
                    </div>

                    <button className="w-full bg-gray-100 text-black py-3 rounded-lg font-semibold hover:bg-gray-300 transition">
                        Submit Registration
                    </button>
                </form>
            </section>

            {/* BACK LINK */}
            <div className="text-center mt-10">
                <Link href="/" className="text-cyan-400 hover:underline">
                    ← Back to Home
                </Link>
            </div>

        </main>
    );
}
