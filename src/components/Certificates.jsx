import React from "react";
import {
  Award,
  ShieldCheck,
  Calendar,
  ExternalLink,
  Sparkles,
  BadgeCheck,
} from "lucide-react";

const Certificates = () => {
  const certifications = [
    {
      id: 1,
      title: "Smart Water: From Technologies to Data Science",
      issuer: "IIT MADRAS",
      date: "July 2026",
      link: "https://workshops.peopleswaterdata.org/",
      desc: "Workshop on water technologies, sensing, data science, and AI using real-world datasets and field-based challenges.",
      color: "from-cyan-400 to-blue-500",
    },

    {
      id: 2,
      title: "Python 101 for Data Science",
      issuer: "IBM SkillsBuild",
      date: "July 2026",
      link: "https://courses.skillsbuild.skillsnetwork.site/certificates/81cc8e8d768e43eaa17f9748416a40d4",
      desc: "Introduction to Python programming and its applications in Data Science.",
      color: "from-violet-500 to-fuchsia-500",
    },

    {
      id: 3,
      title: "Probability and Statistics using Python",
      issuer: "Infosys Springboard",
      date: "Jan 2026",
      link: "https://infyspringboard.onwingspan.com/web/en/app/toc/lex_auth_0126044366859141121050_shared/overview",
      desc: "Learned probability concepts, statistics, variance, skewness, and Python-based analytical techniques.",
      color: "from-pink-500 to-rose-500",
    },

    {
      id: 4,
      title: "Big Data - 301",
      issuer: "Infosys Springboard",
      date: "June 2025",
      link: "https://infyspringboard.onwingspan.com/web/en/app/toc/lex_auth_0126052684230082561692_shared/overview",
      desc: "Worked with Hive, Spark, Big Data concepts, and distributed data processing tools.",
      color: "from-orange-400 to-yellow-500",
    },

    {
      id: 5,
      title: "Overview of Remote Sensing Technology",
      issuer: "ISRO UNDER SHIKSHA GAGAN PROGRAMME",
      date: "July 2025",
      link: "https://www.linkedin.com/",
      desc: "Introduction to remote sensing technology and satellite-based Earth observation systems.",
      color: "from-green-400 to-emerald-500",
    },

    {
      id: 6,
      title: "Oracle Fusion AI Agent Studio Foundations Associate",
      issuer: "Oracle University",
      date: "Aug 2025",
      link: "https://www.linkedin.com/",
      desc: "Learned AI agent fundamentals, Oracle Fusion AI tools, and enterprise AI workflows.",
      color: "from-indigo-400 to-purple-500",
    },
  ];

  return (
    <section
      className="relative text-white py-28 overflow-hidden bg-[#020617]"
      id="certificates"
    >
      {/* BACKGROUND GLOW */}
      <div className="absolute top-10 left-0 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-violet-500/10 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 lg:px-16 relative z-10">
        
        {/* ================= HEADING ================= */}
        <div className="text-center mb-20">
          
          <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full border border-cyan-400/20 bg-[#111a3e] mb-5">
            <Sparkles className="text-cyan-400" size={18} />

            <span className="text-cyan-300 tracking-widest text-sm uppercase">
              Achievements & Certifications
            </span>
          </div>

          <h2 className="text-5xl md:text-7xl font-extrabold text-white leading-tight">
            My{" "}
            <span className="bg-linear-to-r from-cyan-400 via-violet-500 to-pink-500 bg-clip-text text-transparent">
              Certifications
            </span>
          </h2>

          <p className="text-gray-400 mt-6 max-w-2xl mx-auto text-lg leading-relaxed">
            A collection of certifications, workshops, and achievements
            that showcase my learning journey in AI, Data Science,
            Python, Big Data, and emerging technologies.
          </p>
        </div>

        {/* ================= CERTIFICATE GRID ================= */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          
          {certifications.map((cert) => (
            <div
              key={cert.id}
              data-aos="zoom-in"
              className="group relative bg-[#0f172a]/80 backdrop-blur-xl border border-slate-800 rounded-[30px] p-7 overflow-hidden hover:border-cyan-400/40 transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_0_40px_rgba(34,211,238,0.15)]"
            >
              {/* GLOW EFFECT */}
              <div
                className={`absolute inset-0 opacity-0 group-hover:opacity-20 transition duration-500 blur-3xl bg-linear-to-r ${cert.color}`}
              />

              {/* TOP ICON */}
              <div
                className={`relative z-10 w-16 h-16 rounded-2xl flex items-center justify-center bg-linear-to-r ${cert.color} shadow-lg mb-6 group-hover:scale-110 transition duration-500`}
              >
                <Award className="text-white" size={30} />
              </div>

              {/* ISSUER + DATE */}
              <div className="relative z-10 flex flex-wrap items-center gap-4 mb-5 text-sm text-gray-400">
                
                <span className="flex items-center gap-2 bg-[#111827] px-3 py-2 rounded-xl border border-slate-700">
                  <ShieldCheck
                    size={16}
                    className="text-cyan-400"
                  />

                  {cert.issuer}
                </span>

                <span className="flex items-center gap-2 bg-[#111827] px-3 py-2 rounded-xl border border-slate-700">
                  <Calendar
                    size={16}
                    className="text-pink-400"
                  />

                  {cert.date}
                </span>
              </div>

              {/* TITLE */}
              <h3 className="relative z-10 text-2xl font-bold mb-4 text-white leading-snug group-hover:text-cyan-300 transition duration-300">
                {cert.title}
              </h3>

              {/* DESCRIPTION */}
              <p className="relative z-10 text-gray-400 text-sm leading-7 mb-8">
                {cert.desc}
              </p>

              {/* BOTTOM */}
              <div className="relative z-10 flex items-center justify-between">
                
                {/* VERIFIED */}
                <div className="flex items-center gap-2">
                  <BadgeCheck
                    size={18}
                    className="text-green-400"
                  />

                  <span className="text-sm text-gray-300">
                    Verified
                  </span>
                </div>

                {/* LINK */}
                <a
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-sm font-medium text-cyan-400 hover:text-white transition duration-300"
                >
                  View

                  <ExternalLink size={16} />
                </a>
              </div>

              {/* HOVER BORDER */}
              <div
                className={`absolute bottom-0 left-0 h-1 w-0 group-hover:w-full transition-all duration-500 bg-linear-to-r ${cert.color}`}
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certificates;