export default function ContactPage() {
    return (
        <main className="min-h-screen bg-black text-white py-24 px-6 flex flex-col items-center">

            <h1 className="text-4xl md:text-5xl font-bold mb-6">
                Contact Us
            </h1>

            <p className="text-gray-300 max-w-xl text-center mb-10">
                Have questions about DeVoc? Reach out to us anytime!
            </p>

            {/* Form container */}
            <div className="bg-[#1b1b1b] p-8 rounded-lg shadow-xl w-full max-w-xl space-y-6">

                <p><strong>Email:</strong> devoc@farookcollege.ac.in</p>
                <p><strong>Location:</strong> Farook College, Kozhikode</p>

                {/* Contact Form */}
                <form className="space-y-6">
                    <div>
                        <label className="block text-sm mb-2">Your Name</label>
                        <input
                            type="text"
                            className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400"
                            placeholder="John Doe"
                        />
                    </div>

                    <div>
                        <label className="block text-sm mb-2">Message</label>
                        <textarea
                            className="w-full px-4 py-2 bg-black border border-gray-700 rounded-lg text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-cyan-400 h-32"
                            placeholder="Type your message..."
                        ></textarea>
                    </div>

                    <button className="w-full bg-cyan-500 text-black py-3 rounded-lg font-semibold hover:bg-cyan-400 transition">
                        Send Message
                    </button>
                </form>
            </div>
        </main>
    );
}
