import React from "react";
import educ from "../assets/educ.png";
import {
  GraduationCap,
  CalendarDays,
  School,
  Trophy,
  Sparkles,
} from "lucide-react";

const Education = () => {
  const educationData = [
    {
      id: 1,
      degree: "Bachelor of Technology in Computer Science & Engineering",
      institution: "Lakhmi Chand Institute of Technology",
      duration: "2023 - 2027",
      details: "CGPA: 7.3/10 (Till 5th Semester)",
      color: "from-cyan-400 to-blue-500",
    },

    {
      id: 2,
      degree: "Senior Secondary Education",
      institution: "Ram Prasad Singh College",
      duration: "2021 - 2023",
      details: "Percentage: 75.6%",
      color: "from-pink-500 to-violet-500",
    },

    {
      id: 3,
      degree: "Secondary Education",
      institution: "Boy's High School",
      duration: "2019 - 2021",
      details: "Percentage: 82.6%",
      color: "from-orange-400 to-yellow-500",
    },
  ];

  return (
    <section
      className="relative text-white py-28 overflow-hidden bg-[#020617]"
      id="education"
    >
      {/* BACKGROUND GLOW */}
      <div className="absolute top-10 left-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 lg:px-16 relative z-10">
        
        {/* ================= HEADING ================= */}
        <div className="mb-20 text-center">
          
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-cyan-400/20 bg-[#111a3e] mb-5">
            <Sparkles className="text-cyan-400" size={18} />

            <span className="text-cyan-300 tracking-widest text-sm uppercase">
              Learning Journey
            </span>
          </div>

          <h2 className="text-5xl md:text-7xl font-extrabold text-white leading-tight">
            My{" "}
            <span className="bg-linear-to-r from-cyan-400 via-violet-500 to-pink-500 bg-clip-text text-transparent">
              Education
            </span>
          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-lg leading-relaxed">
            A journey of continuous learning, growth, and technical
            excellence in Computer Science and Artificial Intelligence.
          </p>
        </div>

        {/* ================= MAIN CONTENT ================= */}
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          
          {/* ================= LEFT IMAGE ================= */}
          <div
            className="flex justify-center lg:justify-start"
            data-aos="fade-right"
          >
            <div className="relative group">
              
              {/* GLOW */}
              <div className="absolute w-87.5 h-87.5 bg-cyan-500/20 blur-3xl rounded-full" />

              {/* ROTATING BORDER */}
              <div className="absolute -inset-1 rounded-[40px] bg-linear-to-r from-cyan-400 via-violet-500 to-pink-500 opacity-70 blur-sm group-hover:opacity-100 transition duration-500" />

              {/* IMAGE CONTAINER */}
              <div className="relative w-[320px] md:w-105 overflow-hidden rounded-[40px] border border-slate-700 bg-[#0f172a] backdrop-blur-xl">
                
                <img
                  src={educ}
                  alt="Education"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />

                {/* OVERLAY */}
                <div className="absolute inset-0 bg-linear-to-t from-black/70 via-black/10 to-transparent" />

                {/* FLOATING CARD */}
                <div className="absolute bottom-6 left-6 right-6 bg-[#111a3e]/70 backdrop-blur-md border border-slate-700 rounded-2xl p-4">
                  
                  <h3 className="text-xl font-bold text-white">
                    Future AI Engineer
                  </h3>

                  <p className="text-sm text-gray-300 mt-1">
                    Passionate about AI, Data Science & Innovation.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* ================= EDUCATION CARDS ================= */}
          <div
            className="space-y-8"
            data-aos="fade-left"
          >
            {educationData.map((item) => (
              <div
                key={item.id}
                className="group relative bg-[#0f172a]/80 backdrop-blur-xl border border-slate-800 rounded-[30px] p-8 overflow-hidden hover:border-cyan-400/40 transition-all duration-500 hover:scale-[1.02] shadow-2xl"
              >
                {/* CARD GLOW */}
                <div
                  className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition duration-500 blur-3xl bg-linear-to-r ${item.color}`}
                />

                {/* TOP */}
                <div className="relative z-10 flex items-start gap-5">
                  
                  {/* ICON */}
                  <div
                    className={`w-16 h-16 rounded-2xl flex items-center justify-center bg-linear-to-r ${item.color} shadow-lg`}
                  >
                    <GraduationCap className="text-white" size={30} />
                  </div>

                  {/* DEGREE INFO */}
                  <div>
                    <h3 className="text-2xl font-bold text-white leading-snug group-hover:text-cyan-300 transition duration-300">
                      {item.degree}
                    </h3>

                    <div className="flex items-center gap-2 mt-2">
                      <School
                        className="text-cyan-400"
                        size={18}
                      />

                      <p className="text-gray-400 text-sm">
                        {item.institution}
                      </p>
                    </div>
                  </div>
                </div>

                {/* DURATION */}
                <div className="relative z-10 inline-flex items-center gap-3 bg-[#111827] px-5 py-3 rounded-2xl mt-6 border border-slate-700">
                  
                  <CalendarDays
                    className="text-cyan-400"
                    size={18}
                  />

                  <p className="text-gray-300 text-sm">
                    {item.duration}
                  </p>
                </div>

                {/* DETAILS */}
                <p className="relative z-10 text-gray-300 pt-6 leading-8 text-lg">
                  {item.details}
                </p>

                {/* TAG */}
                <div className="relative z-10 pt-6 flex items-center gap-3">
                  
                  <Trophy
                    className="text-yellow-400"
                    size={20}
                  />

                  <span className="text-cyan-300 text-sm font-medium tracking-wide">
                    Academic Excellence
                  </span>
                </div>

                {/* HOVER BORDER */}
                <div
                  className={`absolute bottom-0 left-0 h-1 w-0 group-hover:w-full transition-all duration-500 bg-linear-to-r ${item.color}`}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;