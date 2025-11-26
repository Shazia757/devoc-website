export default function ContactPage() {
    return (
        <main className="min-h-screen bg-gradient-to-b 
from-[#020617] via-[#0a1529] to-[#0f213b]
text-white py-24 px-6 flex flex-col items-center">
            {/* Heading */}
            <h1 className="text-4xl md:text-5xl font-bold mb-4 tracking-tight">
                Contact Us
            </h1>

            <p className="text-gray-300 max-w-xl text-center mb-10 text-lg">
                Have questions about DeVoc? We’re here to help.
            </p>

            {/* Contact Card */}
            <div className="w-full max-w-xl p-8 rounded-2xl shadow-2xl
                            bg-white/5 backdrop-blur-lg border border-white/10 space-y-8">

                {/* Contact Info */}
                <div className="space-y-2">
                    <p className="text-gray-300">
                        <strong className="text-white">Email:</strong> devoc@farookcollege.ac.in
                    </p>
                    <p className="text-gray-300">
                        <strong className="text-white">Location:</strong> Farook College, Kozhikode
                    </p>
                </div>

                {/* Contact Form */}
                <form className="space-y-6">

                    <div>
                        <label className="block text-sm mb-2 text-gray-300">Your Name</label>
                        <input
                            type="text"
                            className="w-full px-4 py-3 bg-[#0c1624] border border-white/10 
                                       rounded-lg text-white placeholder-gray-500 
                                       focus:outline-none focus:ring-2 focus:ring-white/40"
                            placeholder="Enter your name"
                        />
                    </div>

                    <div>
                        <label className="block text-sm mb-2 text-gray-300">Message</label>
                        <textarea
                            className="w-full px-4 py-3 bg-[#0c1624] border border-white/10 
                                       rounded-lg text-white placeholder-gray-500 h-32
                                       focus:outline-none focus:ring-2 focus:ring-white/40"
                            placeholder="Type your message..."
                        ></textarea>
                    </div>

                    {/* White Button */}
                    <button className="w-full bg-white text-black py-3 rounded-lg font-semibold 
                                       hover:bg-gray-200 transition shadow-md">
                        Send Message
                    </button>
                </form>
            </div>
        </main>
    );
}
