import Section from "../components/Section";
import Link from "next/link";

export default function Home() {
  return (
    <main className="bg-black text-white">

      {/* HERO SECTION */}
      <section className="flex flex-col justify-center items-center text-center 
py-48 md:py-72 px-6 
bg-gradient-to-b from-[#020617] via-[#0f1c33] to-[#1a2f4f]">

        <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight text-white drop-shadow-xl">
          Devoc — Learn Software Development the Right Way
        </h1>

        <p className="text-gray-400 max-w-2xl text-lg md:text-xl mb-10 leading-relaxed">
          Breaking barriers for beginners. Simplifying complex concepts.
          Grow technically and personally, preparing for the competitive job market.
        </p>

        <Link
          href="/register"
          className="bg-white text-black px-8 py-3 rounded-lg font-semibold 
  hover:bg-gray-200 transition shadow-sm"
        >
          Register Now
        </Link>
      </section>

      {/* ABOUT SECTION */}

      <Section id="about" title="What is Devoc?" className="scroll-mt-24">
        <p className="text-gray-300 leading-relaxed">
          DeVoc is a place to learn software development the easy way—breaking barriers for beginners,
          simplifying complex concepts, and developing essential soft skills.
        </p>

        <h3 className="text-2xl font-semibold text-gray-200 mt-8">Mode of Learning</h3>
        <ul className="list-disc list-inside mt-4 space-y-2 text-gray-400">

          <li><strong>Hybrid:</strong> Combination of online + offline classes, workshops, and self-learning.</li>
          <li><strong>Flexible Duration:</strong> Students can progress at their own pace, moving stage by stage.</li>
        </ul>

        <h3 className="text-2xl font-semibold text-gray-200 mt-8">What We Provide</h3>
        <ul className="list-disc list-inside mt-4 space-y-2 text-gray-400">
          <li><strong>Guidance in Coding & Programming:</strong> From basics to advanced levels, with freedom to choose any programming language or framework.</li>
          <li><strong>Learning Resources:</strong> Curated study materials, tools, and structured guidance.</li>
          <li><strong>Mentorship:</strong> Senior students and mentors to provide continuous support.</li>
          <li><strong>Soft Skills Development:</strong> Communication, teamwork, and problem-solving practice.</li>
          <li><strong>Career-Oriented Training:</strong> Real-time mock interviews, project reviews, and connections with industry professionals.</li>
          <li><strong>Hands-on Projects:</strong> Each student will complete a minimum of 3 projects by the end of the program.</li>
          <li><strong>Self-Learning Culture:</strong> Students will be guided to develop independent learning and research skills.</li>
        </ul>

        <h3 className="text-2xl font-semibold text-gray-200 mt-8">Expected Outcomes</h3>
        <ul className="list-disc list-inside mt-4 space-y-2 text-gray-400">
          <li>Acquire strong foundations in coding and software development.</li>
          <li>Complete real projects that strengthen their portfolio.</li>
          <li>Gain confidence through mock interviews and real-world exposure.</li>
          <li>Improve communication and professional skills.</li>
          <li>Be well-prepared for internships and job opportunities.</li>
        </ul>

        <h3 className="text-2xl font-semibold text-gray-200 mt-8">Our Commitment</h3>
        <p className="text-gray-400 mt-4">
          We assure that DeVoc will focus on quality rather than quantity, ensuring every participant receives personal guidance and practical experience.
        </p>
      </Section>

      {/* PROGRAM HIGHLIGHTS SECTION */}
      <Section title="Program Highlights">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-6">
          {[
            { title: "Hybrid Learning", desc: "Online + offline interactive learning experience." },
            { title: "Mentorship", desc: "Guidance from senior students and developers." },
            { title: "Hands-on Projects", desc: "Build 3 real-world projects by the end." },
            { title: "Career Training", desc: "Mock interviews, resume prep, and industry guidance." }
          ].map((item) => (
            <div
              key={item.title}
              className="p-6 rounded-2xl border border-white/10 shadow-md 
                 bg-white/5 backdrop-blur 
                 hover:bg-white/10 hover:shadow-xl transition"
            >
              <h3 className="text-xl font-semibold text-white mb-2">{item.title}</h3>
              <p className="text-gray-300">{item.desc}</p>
            </div>
          ))}
        </div>


      </Section>

      {/* CTA SECTION */}
      <section className="text-center py-24 bg-gradient-to-br from-[#0a1020] to-[#1c2b4d]">
        <h2 className="text-3xl font-bold mb-6 text-white">Ready to Start Your Journey?</h2>
        <Link
          href="/register"
          className="bg-white text-black px-8 py-3 rounded-lg font-semibold 
hover:bg-gray-200 transition"
        >
          Register Now
        </Link>
      </section>



    </main>
  );
}
