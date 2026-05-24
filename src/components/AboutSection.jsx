import React from "react";
import about from "../assets/about.png";
import {
  Brain,
  Sparkles,
  GraduationCap,
  BadgeCheck,
} from "lucide-react";

const AboutSection = () => {
  return (
    <section
      id="about"
      className="relative text-white overflow-hidden py-24 px-6 bg-[#020617]"
    >
      {/* BACKGROUND EFFECTS */}
      <div className="absolute top-10 left-0 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-violet-500/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center relative z-10">
        
        {/* ================= LEFT CONTENT ================= */}
        <div data-aos="fade-right">
          
          {/* SMALL TAG */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#111a3e] border border-cyan-400/20 mb-6">
            <Sparkles className="text-cyan-400" size={18} />
            <span className="text-sm text-cyan-300 tracking-wide">
              ABOUT ME
            </span>
          </div>

          {/* HEADING */}
          <h2 className="text-5xl md:text-6xl font-extrabold leading-tight mb-8">
            More About{" "}
            <span className="bg-linear-to-r from-cyan-400 via-violet-500 to-pink-500 bg-clip-text text-transparent">
              Me
            </span>
          </h2>

          {/* DESCRIPTION */}
          <p className="text-gray-400 text-lg leading-relaxed mb-8">
            I am a passionate{" "}
            <span className="text-cyan-400 font-semibold">
              3rd-year B.Tech Computer Science student
            </span>{" "}
            focused on Artificial Intelligence, Data Science, and emerging
            technologies.
            <br />
            <br />
            I love building real-world AI solutions, exploring machine
            learning concepts, and continuously learning through projects,
            internships, workshops, and certifications.
            <br />
            <br />
            My goal is to contribute to innovative AI-driven projects while
            growing as a future Data Scientist and AI Engineer.
          </p>

          {/* MINI FEATURES */}
          <div className="space-y-4 mb-10">
            
            <div className="flex items-center gap-4 bg-[#0f172a] border border-slate-800 rounded-2xl p-4 hover:border-cyan-400/40 transition duration-300">
              <Brain className="text-cyan-400" size={28} />

              <div>
                <h3 className="font-semibold text-lg">
                  AI & Machine Learning Enthusiast
                </h3>

                <p className="text-gray-400 text-sm">
                  Exploring intelligent systems and predictive models.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-[#0f172a] border border-slate-800 rounded-2xl p-4 hover:border-pink-400/40 transition duration-300">
              <GraduationCap className="text-pink-400" size={28} />

              <div>
                <h3 className="font-semibold text-lg">
                  Continuous Learner
                </h3>

                <p className="text-gray-400 text-sm">
                  Constantly improving through certifications and projects.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 bg-[#0f172a] border border-slate-800 rounded-2xl p-4 hover:border-violet-400/40 transition duration-300">
              <BadgeCheck className="text-violet-400" size={28} />

              <div>
                <h3 className="font-semibold text-lg">
                  Internship Ready
                </h3>

                <p className="text-gray-400 text-sm">
                  Looking for opportunities to apply technical expertise.
                </p>
              </div>
            </div>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-3 gap-6">
            
            <div className="text-center rounded-3xl bg-[#111a3e]/80 border border-cyan-400/20 p-6 hover:scale-105 hover:border-cyan-400 transition duration-300 shadow-lg">
              <h3 className="text-cyan-400 font-extrabold text-4xl">
                5+
              </h3>

              <p className="text-sm text-gray-400 uppercase tracking-wider mt-2">
                Projects
              </p>
            </div>

            <div className="text-center rounded-3xl bg-[#111a3e]/80 border border-pink-400/20 p-6 hover:scale-105 hover:border-pink-400 transition duration-300 shadow-lg">
              <h3 className="text-pink-400 font-extrabold text-4xl">
                6+
              </h3>

              <p className="text-sm text-gray-400 uppercase tracking-wider mt-2">
                Months
              </p>
            </div>

            <div className="text-center rounded-3xl bg-[#111a3e]/80 border border-violet-400/20 p-6 hover:scale-105 hover:border-violet-400 transition duration-300 shadow-lg">
              <h3 className="text-violet-400 font-extrabold text-4xl">
                AI
              </h3>

              <p className="text-sm text-gray-400 uppercase tracking-wider mt-2">
                Focused
              </p>
            </div>
          </div>
        </div>

        {/* ================= RIGHT IMAGE ================= */}
        <div
          className="flex justify-center lg:justify-end relative"
          data-aos="fade-left"
        >
          {/* GLOW */}
          <div className="absolute w-87.5 h-87.5 bg-cyan-500/20 blur-3xl rounded-full" />

          {/* IMAGE CARD */}
          <div className="relative group">
            
            {/* OUTER ROTATING BORDER */}
            <div className="absolute -inset-1 rounded-[40px] bg-linear-to-r from-cyan-400 via-violet-500 to-pink-500 opacity-70 blur-sm group-hover:opacity-100 transition duration-500" />

            {/* MAIN IMAGE CONTAINER */}
            <div className="relative w-[320px] md:w-105 overflow-hidden rounded-[40px] border border-slate-700 bg-[#0f172a] backdrop-blur-xl">
              
              {/* IMAGE */}
              <img
                src={about}
                alt="About"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
              />

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent" />

              {/* FLOATING CARD */}
              <div className="absolute bottom-6 left-6 right-6 bg-[#111a3e]/70 backdrop-blur-md border border-slate-700 rounded-2xl p-4">
                <h3 className="text-xl font-bold text-white">
                  Aspiring AI Engineer
                </h3>

                <p className="text-sm text-gray-300 mt-1">
                  Passionate about Data Science, Machine Learning & Innovation.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;