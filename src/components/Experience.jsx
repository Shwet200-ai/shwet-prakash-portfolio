import React from "react";
import {
  BrainCircuit,
  Database,
  Cpu,
  Sigma,
  GitBranch,
  Sparkles,
  Users,
  ShieldCheck,
  MessageSquareMore,
  Star,
  Layers3,
  Rocket,
  BriefcaseBusiness,
  GraduationCap,
  CalendarDays,
} from "lucide-react";

const Experience = () => {

  // ================= TECHNICAL SKILLS =================

  const technicalSkills = [
    {
      id: 1,
      name: "Python",
      percentage: 90,
      image:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg",
      color: "from-cyan-400 to-blue-500",
    },

    {
      id: 2,
      name: "C++",
      percentage: 80,
      image:
        "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/cplusplus/cplusplus-original.svg",
      color: "from-blue-500 to-indigo-600",
    },

    {
      id: 3,
      name: "Machine Learning",
      percentage: 88,
      icon: BrainCircuit,
      color: "from-violet-500 to-fuchsia-500",
    },

    {
      id: 4,
      name: "Deep Learning",
      percentage: 80,
      icon: Cpu,
      color: "from-pink-500 to-rose-500",
    },

    {
      id: 5,
      name: "Statistics",
      percentage: 82,
      icon: Sigma,
      color: "from-green-400 to-emerald-500",
    },

    {
      id: 6,
      name: "SQL & Databases",
      percentage: 86,
      icon: Database,
      color: "from-orange-400 to-yellow-500",
    },

    {
      id: 7,
      name: "Git & GitHub",
      percentage: 78,
      icon: GitBranch,
      color: "from-indigo-400 to-purple-500",
    },

    {
      id: 8,
      name: "Data Analytics",
      percentage: 84,
      icon: Layers3,
      color: "from-sky-400 to-cyan-500",
    },
  ];

  // ================= SOFT SKILLS =================

  const softSkills = [
    {
      id: 1,
      name: "Leadership",
      percentage: 88,
      icon: Users,
      color: "from-cyan-400 to-blue-500",
    },

    {
      id: 2,
      name: "Communication",
      percentage: 82,
      icon: MessageSquareMore,
      color: "from-pink-500 to-violet-500",
    },

    {
      id: 3,
      name: "Problem Solving",
      percentage: 94,
      icon: Sparkles,
      color: "from-yellow-400 to-orange-500",
    },

    {
      id: 4,
      name: "Discipline",
      percentage: 86,
      icon: ShieldCheck,
      color: "from-green-400 to-teal-500",
    },
  ];

  // ================= EXPERIENCE =================

  const experiences = [
    {
      id: 1,
      role: "Data Science Research Intern",
      company: "IIT Indore",
      duration: "25 May 2026 - Present",
      desc: "Currently working in a research-focused online internship program at IIT Indore focused on Data Science, analytics, Machine Learning, and AI-driven problem solving using real-world research methodologies and data-centric approaches.",
      color: "from-cyan-400 to-blue-500",
    },

    {
      id: 2,
      role: "Hands-on Workshop Participant",
      company: "IIT Madras",
      duration: "6 April 2026 - 8 April 2026",
      desc: "Participated in a 3-day intensive hands-on workshop on Smart Water: From Technologies to Data Science covering AI applications, sensing systems, smart technologies, and real-world datasets.",
      color: "from-violet-500 to-fuchsia-500",
    },

    {
      id: 3,
      role: "Data Science & AI Trainee",
      company: "PW Skills",
      duration: "2024 - Present",
      desc: "Learning Python, Machine Learning, Statistics, Deep Learning, NLP, Generative AI, SQL, and Data Analytics through a structured professional Data Science program with projects and practical learning.",
      color: "from-pink-500 to-rose-500",
    },
  ];

  // ================= SKILL CARD =================

  const SkillCard = ({ skill }) => {
    return (
      <div
        className="
          group relative
          cursor-pointer
          transition-all duration-700
          hover:-translate-y-4
        "
      >

        {/* GLOW */}
        <div
          className={`
            absolute inset-0
            rounded-[40px]
            blur-3xl opacity-20
            group-hover:opacity-70
            transition-all duration-700
            bg-linear-to-r ${skill.color}
          `}
        />

        {/* CARD */}
        <div
          className="
            relative
            bg-[#081121]/80
            backdrop-blur-xl
            border border-slate-700/70
            rounded-[40px]
            p-8
            w-72.5
            h-85
            overflow-hidden
            transition-all duration-700
            group-hover:border-cyan-400/50
            group-hover:shadow-[0_0_60px_rgba(34,211,238,0.25)]
          "
        >

          {/* TOP LINE */}
          <div
            className="
              absolute top-0 left-0
              w-full h-1
              bg-linear-to-r
              from-cyan-400
              via-violet-500
              to-pink-500
            "
          />

          {/* STAR */}
          <div
            className="
              absolute top-5 right-5
              bg-white/10
              p-2 rounded-full
            "
          >
            <Star
              size={15}
              className="
                text-yellow-300
                group-hover:rotate-180
                transition-all duration-700
              "
            />
          </div>

          {/* CIRCLE */}
          <div
            className="
              relative mx-auto
              w-40 h-40
              rounded-full
              flex items-center justify-center
              transition-all duration-700
              group-hover:scale-110
            "
            style={{
              background: `conic-gradient(
                #22d3ee ${skill.percentage * 3.6}deg,
                #8b5cf6 ${skill.percentage * 3.6}deg,
                #111827 0deg
              )`,
            }}
          >

            {/* INNER */}
            <div
              className="
                w-32 h-32
                rounded-full
                bg-[#020617]
                border border-slate-700
                flex flex-col
                items-center justify-center
                group-hover:border-cyan-400
                transition-all duration-500
              "
            >

              {/* IMAGE / ICON */}
              <div
                className={`
                  p-4 rounded-full
                  bg-linear-to-r ${skill.color}
                  shadow-lg
                  transition-all duration-700
                  group-hover:scale-125
                  group-hover:rotate-6
                `}
              >
                {skill.image ? (
                  <img
                    src={skill.image}
                    alt={skill.name}
                    className="w-10 h-10 object-contain"
                  />
                ) : (
                  <skill.icon
                    size={34}
                    className="text-white"
                  />
                )}
              </div>

              {/* PERCENT */}
              <h2
                className="
                  text-white
                  text-2xl font-black
                  mt-3
                  group-hover:text-cyan-300
                  transition-all duration-500
                "
              >
                {skill.percentage}%
              </h2>
            </div>
          </div>

          {/* TEXT */}
          <div className="text-center mt-8">

            <h2
              className="
                text-2xl font-bold text-white
                group-hover:text-cyan-300
                transition-all duration-500
              "
            >
              {skill.name}
            </h2>

            <p
              className="
                text-slate-400
                mt-3
                text-sm
                leading-7
              "
            >
              Practical experience and strong understanding of {skill.name}.
            </p>

          </div>
        </div>
      </div>
    );
  };

  return (
    <section
      id="skills"
      className="
        relative
        overflow-hidden
        bg-[#020617]
        py-32 px-6
      "
    >

      {/* BG GLOW */}
      <div className="absolute top-20 left-10 w-87.5 h-87.5 bg-cyan-500/10 rounded-full blur-3xl" />

      <div className="absolute bottom-10 right-10 w-87.5 h-87.5 bg-violet-500/10 rounded-full blur-3xl" />

      {/* GRID */}
      <div
        className="
          absolute inset-0
          opacity-[0.03]
          bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]
          bg-size-[80px_80px]
        "
      />

      {/* HEADING */}
      <div className="text-center relative z-10 mb-28">

        <div
          className="
            inline-flex items-center gap-3
            px-6 py-3
            rounded-full
            bg-[#111827]/60
            border border-cyan-400/20
            backdrop-blur-xl
            mb-8
          "
        >
          <Rocket className="text-cyan-400" size={18} />

          <span
            className="
              text-cyan-300
              uppercase tracking-[5px]
              text-sm font-medium
            "
          >
            My Expertise
          </span>
        </div>

        <h1
          className="
            text-5xl md:text-7xl
            font-black
            text-white
            leading-tight
          "
        >
          Data Science <br />

          <span
            className="
              bg-linear-to-r
              from-cyan-400
              via-violet-500
              to-pink-500
              bg-clip-text
              text-transparent
            "
          >
            Skill Universe
          </span>
        </h1>

        <p
          className="
            text-slate-400
            mt-8
            max-w-3xl
            mx-auto
            text-lg
            leading-9
          "
        >
          Passionate about Artificial Intelligence,
          Machine Learning, Deep Learning,
          NLP, Generative AI, and building
          intelligent systems.
        </p>
      </div>

      {/* TECHNICAL SKILLS */}
      <div className="relative z-10 mb-32">

        <div
          className="
            flex items-center justify-center
            gap-4 mb-16
          "
        >
          <BrainCircuit
            className="text-cyan-400"
            size={38}
          />

          <h2
            className="
              text-4xl font-black text-white
            "
          >
            Technical Skills
          </h2>
        </div>

        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-4
            gap-12
            place-items-center
          "
        >
          {technicalSkills.map((skill) => (
            <SkillCard
              key={skill.id}
              skill={skill}
            />
          ))}
        </div>
      </div>

      {/* SOFT SKILLS */}
      <div className="relative z-10 mb-32">

        <div
          className="
            flex items-center justify-center
            gap-4 mb-16
          "
        >
          <Users
            className="text-pink-400"
            size={38}
          />

          <h2
            className="
              text-4xl font-black text-white
            "
          >
            Soft Skills
          </h2>
        </div>

        <div
          className="
            grid
            grid-cols-1
            sm:grid-cols-2
            lg:grid-cols-4
            gap-12
            place-items-center
          "
        >
          {softSkills.map((skill) => (
            <SkillCard
              key={skill.id}
              skill={skill}
            />
          ))}
        </div>
      </div>

      {/* EXPERIENCE */}
      <div className="relative z-10 mt-40">

        {/* TOP GLOW */}
        <div className="absolute left-1/2 -translate-x-1/2 -top-20 w-125 h-125 bg-cyan-500/10 blur-3xl rounded-full" />

        {/* HEADING */}
        <div className="text-center mb-24 relative z-10">

          <div
            className="
              inline-flex items-center gap-3
              px-7 py-3 rounded-full
              bg-[#0f172a]/80
              border border-cyan-400/20
              backdrop-blur-xl mb-8
              shadow-[0_0_30px_rgba(34,211,238,0.12)]
            "
          >
            <BriefcaseBusiness
              className="text-cyan-400"
              size={20}
            />

            <span
              className="
                text-cyan-300
                uppercase tracking-[6px]
                text-sm font-semibold
              "
            >
              Experience
            </span>
          </div>

          <h1
            className="
              text-5xl md:text-7xl
              font-black text-white
              leading-tight
            "
          >
            My Professional <br />

            <span
              className="
                bg-linear-to-r
                from-cyan-400
                via-violet-500
                to-pink-500
                bg-clip-text text-transparent
              "
            >
              Learning Journey
            </span>
          </h1>

          <p
            className="
              text-slate-400
              mt-8 max-w-3xl
              mx-auto text-lg
              leading-9
            "
          >
            Exploring Artificial Intelligence,
            Machine Learning, Deep Learning,
            NLP, and Data Science through
            internships, research, workshops,
            and real-world learning experiences.
          </p>
        </div>

        {/* TIMELINE */}
        <div className="relative max-w-6xl mx-auto">

          {/* CENTER LINE */}
          <div
            className="
              hidden md:block
              absolute left-1/2 top-0
              -translate-x-1/2
              w-1 h-full
              rounded-full
              bg-linear-to-b
              from-cyan-400
              via-violet-500
              to-pink-500
              shadow-[0_0_30px_rgba(34,211,238,0.6)]
            "
          />

          {/* MOBILE LINE */}
          <div
            className="
              md:hidden
              absolute left-4 top-0
              w-0.75 h-full
              rounded-full
              bg-linear-to-b
              from-cyan-400
              via-violet-500
              to-pink-500
            "
          />

          {/* EXPERIENCE ITEMS */}
          <div className="space-y-28">

            {experiences.map((exp, index) => (

              <div
                key={exp.id}
                className={`
                  relative flex items-center
                  ${
                    index % 2 === 0
                      ? "md:flex-row"
                      : "md:flex-row-reverse"
                  }
                  flex-col md:gap-24 gap-10
                `}
              >

                {/* ICON */}
                <div
                  className={`
                    absolute
                    left-0 md:left-1/2
                    md:-translate-x-1/2
                    top-8
                    z-30
                  `}
                >

                  <div
                    className={`
                      absolute inset-0
                      rounded-full blur-xl
                      opacity-70
                      bg-linear-to-r ${exp.color}
                    `}
                  />

                  <div
                    className={`
                      relative
                      w-16 h-16
                      rounded-2xl
                      bg-linear-to-r ${exp.color}
                      flex items-center justify-center
                      border-4 border-[#020617]
                      shadow-[0_0_30px_rgba(34,211,238,0.5)]
                    `}
                  >
                    <GraduationCap
                      size={28}
                      className="text-white"
                    />
                  </div>
                </div>

                {/* CARD */}
                <div
                  className="
                    ml-14 md:ml-0
                    w-full md:w-[44%]
                    relative
                    group
                  "
                >

                  {/* GLOW */}
                  <div
                    className={`
                      absolute inset-0
                      rounded-[35px]
                      blur-2xl opacity-20
                      group-hover:opacity-60
                      transition-all duration-700
                      bg-linear-to-r ${exp.color}
                    `}
                  />

                  {/* MAIN CARD */}
                  <div
                    className="
                      relative
                      bg-[#081121]/80
                      backdrop-blur-2xl
                      border border-slate-700
                      rounded-[35px]
                      p-8
                      overflow-hidden
                      transition-all duration-700
                      hover:-translate-y-4
                      hover:border-cyan-400/40
                      hover:shadow-[0_0_50px_rgba(34,211,238,0.25)]
                    "
                  >

                    {/* TOP LINE */}
                    <div
                      className={`
                        absolute top-0 left-0
                        h-1 w-full
                        bg-linear-to-r ${exp.color}
                      `}
                    />

                    {/* BADGE */}
                    <div
                      className="
                        inline-flex items-center gap-2
                        px-4 py-2 rounded-full
                        bg-[#0f172a]
                        border border-white/10
                        mb-6
                      "
                    >
                      <Rocket
                        size={16}
                        className="text-cyan-400"
                      />

                      <span
                        className="
                          text-cyan-300
                          text-xs font-semibold
                          tracking-[3px]
                          uppercase
                        "
                      >
                        Experience
                      </span>
                    </div>

                    {/* ROLE */}
                    <h2
                      className="
                        text-3xl md:text-4xl
                        font-black text-white
                        leading-tight
                        group-hover:text-cyan-300
                        transition-all duration-500
                      "
                    >
                      {exp.role}
                    </h2>

                    {/* COMPANY */}
                    <div
                      className="
                        flex flex-wrap items-center
                        gap-4 mt-6
                      "
                    >

                      <div
                        className={`
                          px-5 py-2 rounded-full
                          bg-linear-to-r ${exp.color}
                          text-white
                          text-sm font-semibold
                          shadow-lg
                        `}
                      >
                        {exp.company}
                      </div>

                      <div
                        className="
                          flex items-center gap-2
                          text-slate-400
                          text-sm
                        "
                      >
                        <CalendarDays size={16} />

                        {exp.duration}
                      </div>

                    </div>

                    {/* DESC */}
                    <p
                      className="
                        text-slate-400
                        mt-8
                        leading-9
                        text-lg
                      "
                    >
                      {exp.desc}
                    </p>

                    {/* FOOTER */}
                    <div
                      className="
                        mt-8 pt-6
                        border-t border-slate-700
                        flex items-center justify-between
                        flex-wrap gap-4
                      "
                    >

                      <div className="flex items-center gap-3">

                        <div
                          className="
                            w-10 h-10
                            rounded-full
                            bg-cyan-400/10
                            flex items-center justify-center
                          "
                        >
                          <BrainCircuit
                            size={20}
                            className="text-cyan-400"
                          />
                        </div>

                        <div>
                          <h4 className="text-white font-semibold">
                            AI & Data Science
                          </h4>

                          <p className="text-slate-500 text-sm">
                            Research & Learning
                          </p>
                        </div>
                      </div>

                      <div
                        className="
                          px-4 py-2 rounded-full
                          bg-emerald-500/10
                          border border-emerald-400/20
                          text-emerald-300
                          text-sm font-medium
                        "
                      >
                        Active
                      </div>

                    </div>

                  </div>
                </div>

              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;