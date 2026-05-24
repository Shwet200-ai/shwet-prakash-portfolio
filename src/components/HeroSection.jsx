import React from "react";
import { Download, Sparkles, ArrowRight } from "lucide-react";
import hero from "../assets/php.jpeg";

const HeroSection = () => {
  return (
    <section
      className="
        relative
        min-h-screen
        flex items-center
        overflow-hidden
        bg-[#020617]
        pt-36
        pb-20
      "
      id="home"
      data-aos="zoom-in-up"
    >
      {/* ================= BACKGROUND EFFECTS ================= */}

      {/* CYAN GLOW */}
      <div
        className="
          absolute top-0 left-0
          w-125 h-125
          bg-cyan-500/20
          rounded-full
          blur-3xl
        "
      />

      {/* PURPLE GLOW */}
      <div
        className="
          absolute bottom-0 right-0
          w-125 h-125
          bg-violet-500/20
          rounded-full
          blur-3xl
        "
      />

      {/* GRID EFFECT */}
      <div
        className="
          absolute inset-0
          opacity-[0.04]
          bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)]
          bg-size-[80px_80px]
        "
      />

      {/* ================= MAIN CONTENT ================= */}

      <div className="max-w-7xl mx-auto px-6 lg:px-16 relative z-10 w-full">
        <div className="grid lg:grid-cols-2 gap-20 items-center">

          {/* ================================================= */}
          {/* LEFT CONTENT */}
          {/* ================================================= */}

          <div className="text-center lg:text-left">

            {/* SMALL BADGE */}
            <div
              className="
                inline-flex items-center gap-2
                px-5 py-2
                rounded-full
                border border-cyan-400/20
                bg-[#111a3e]/70
                backdrop-blur-xl
                mb-8
                hover:scale-105
                transition-all duration-500
              "
            >
              <Sparkles
                className="text-cyan-400 animate-pulse"
                size={18}
              />

              <span
                className="
                  text-cyan-300
                  tracking-widest
                  text-sm
                  uppercase
                  font-medium
                "
              >
                AI • Data Science • Machine Learning
              </span>
            </div>

            {/* MAIN TITLE */}
            <h1
              className="
                text-5xl md:text-7xl lg:text-8xl
                font-black
                leading-tight
                text-white
              "
            >
              Hi, I'm{" "}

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
                Shwet
              </span>

              <span className="inline-block ml-2 animate-bounce">
                👋
              </span>
            </h1>

            {/* SUBTITLE */}
            <h2
              className="
                mt-7
                text-2xl md:text-4xl
                font-bold
                text-gray-200
              "
            >
              Aspiring{" "}

              <span className="text-cyan-400">
                Data Scientist
              </span>{" "}
              &{" "}

              <span className="text-violet-400">
                AI Engineer
              </span>
            </h2>

            {/* DESCRIPTION */}
            <p
              className="
                text-gray-400
                mt-8
                text-lg md:text-xl
                leading-9
                max-w-2xl
                mx-auto lg:mx-0
              "
            >
              Passionate about building intelligent systems using{" "}

              <span className="text-cyan-300 font-medium">
                Machine Learning
              </span>
              ,{" "}

              <span className="text-violet-300 font-medium">
                Artificial Intelligence
              </span>{" "}
              and{" "}

              <span className="text-pink-300 font-medium">
                Data Analytics
              </span>
              .

              <br />
              <br />

              I enjoy transforming raw data into impactful solutions,
              exploring cutting-edge technologies, and creating
              innovative AI-driven applications for the future.
            </p>

            {/* ================= BUTTONS ================= */}

            <div
              className="
                flex flex-col sm:flex-row
                items-center gap-5
                mt-12
                justify-center lg:justify-start
              "
            >
              {/* HIRE ME BUTTON */}

              <button
                className="
                  group relative overflow-hidden
                  px-8 py-4 rounded-2xl
                  bg-linear-to-r
                  from-cyan-500 to-violet-500
                  text-white font-bold text-lg
                  shadow-[0_0_40px_rgba(34,211,238,0.35)]
                  hover:scale-105
                  transition-all duration-500
                "
              >
                <span
                  className="
                    relative z-10
                    flex items-center gap-3
                  "
                >
                  Hire Me

                  <ArrowRight
                    size={20}
                    className="
                      group-hover:translate-x-1
                      transition duration-300
                    "
                  />
                </span>

                {/* HOVER EFFECT */}
                <div
                  className="
                    absolute inset-0
                    bg-white/10
                    opacity-0
                    group-hover:opacity-100
                    transition duration-500
                  "
                />
              </button>

              {/* RESUME BUTTON */}

              <a
                href="https://drive.google.com/file/d/1KjTDg7CAowUeaAC3RShlx1xJnp7gaFWC/view?usp=sharing"
                download="shwet_prakash_resume.pdf"
                className="
                  group flex items-center gap-3
                  px-8 py-4 rounded-2xl
                  border border-cyan-400/30
                  bg-[#111a3e]/50
                  backdrop-blur-xl
                  text-cyan-300
                  font-semibold
                  text-lg
                  hover:bg-cyan-400/10
                  hover:border-cyan-400
                  hover:scale-105
                  transition-all duration-500
                "
              >
                <Download
                  size={22}
                  className="
                    group-hover:-translate-y-1
                    transition duration-300
                  "
                />

                Download Resume
              </a>
            </div>

            {/* ================= STATS ================= */}

            <div
              className="
                grid grid-cols-3 gap-6
                mt-16
                max-w-2xl
                mx-auto lg:mx-0
              "
            >
              {/* CARD 1 */}

              <div
                className="
                  bg-[#111a3e]/70
                  backdrop-blur-xl
                  border border-cyan-400/10
                  rounded-3xl
                  p-6
                  hover:scale-105
                  hover:border-cyan-400/40
                  transition-all duration-500
                "
              >
                <h3
                  className="
                    text-4xl
                    font-black
                    text-cyan-400
                  "
                >
                  5+
                </h3>

                <p
                  className="
                    text-gray-400
                    mt-2
                    text-sm
                    uppercase
                    tracking-wider
                  "
                >
                  Projects
                </p>
              </div>

              {/* CARD 2 */}

              <div
                className="
                  bg-[#111a3e]/70
                  backdrop-blur-xl
                  border border-violet-400/10
                  rounded-3xl
                  p-6
                  hover:scale-105
                  hover:border-violet-400/40
                  transition-all duration-500
                "
              >
                <h3
                  className="
                    text-4xl
                    font-black
                    text-violet-400
                  "
                >
                  AI
                </h3>

                <p
                  className="
                    text-gray-400
                    mt-2
                    text-sm
                    uppercase
                    tracking-wider
                  "
                >
                  Focused
                </p>
              </div>

              {/* CARD 3 */}

              <div
                className="
                  bg-[#111a3e]/70
                  backdrop-blur-xl
                  border border-pink-400/10
                  rounded-3xl
                  p-6
                  hover:scale-105
                  hover:border-pink-400/40
                  transition-all duration-500
                "
              >
                <h3
                  className="
                    text-4xl
                    font-black
                    text-pink-400
                  "
                >
                  ML
                </h3>

                <p
                  className="
                    text-gray-400
                    mt-2
                    text-sm
                    uppercase
                    tracking-wider
                  "
                >
                  Enthusiast
                </p>
              </div>
            </div>
          </div>

          {/* ================================================= */}
          {/* RIGHT IMAGE */}
          {/* ================================================= */}

          <div className="relative flex justify-center">

            {/* BIG GLOW */}
            <div
              className="
                absolute
                w-112.5 h-112.5
                bg-linear-to-r
                from-cyan-500/30
                via-violet-500/20
                to-pink-500/30
                rounded-full
                blur-3xl
                animate-pulse
              "
            />

            {/* IMAGE CONTAINER */}
            <div className="relative group">

              {/* ANIMATED BORDER */}
              <div
                className="
                  absolute -inset-1
                  rounded-4xl
                  bg-linear-to-r
                  from-cyan-400
                  via-violet-500
                  to-pink-500
                  blur-sm opacity-70
                  group-hover:opacity-100
                  transition duration-500
                "
              />

              {/* MAIN IMAGE CARD */}
              <div
                className="
                  relative overflow-hidden
                  rounded-4xl
                  border border-slate-700
                  bg-[#0f172a]
                  backdrop-blur-xl
                  shadow-2xl
                "
              >
                {/* IMAGE */}
                <img
                  src={hero}
                  alt="Hero"
                  className="
                    w-[320px] md:w-107.5
                    aspect-3/4
                    object-cover object-top
                    transition-all duration-700
                    group-hover:scale-110
                  "
                />

                {/* OVERLAY */}
                <div
                  className="
                    absolute inset-0
                    bg-linear-to-t
                    from-black/80
                    via-black/10
                    to-transparent
                  "
                />

                {/* FLOATING INFO CARD */}
                <div
                  className="
                    absolute bottom-6 left-6 right-6
                    bg-[#111a3e]/70
                    backdrop-blur-md
                    border border-slate-700
                    rounded-2xl
                    p-5
                  "
                >
                  <h3
                    className="
                      text-2xl
                      font-bold
                      text-white
                    "
                  >
                    Future AI Engineer 🚀
                  </h3>

                  <p
                    className="
                      text-gray-300
                      mt-2
                      leading-7
                    "
                  >
                    Passionate about Machine Learning,
                    Deep Learning, AI Research,
                    and building intelligent systems.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default HeroSection;