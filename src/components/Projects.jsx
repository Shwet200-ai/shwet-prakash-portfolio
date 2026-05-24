import React from "react";

const Projects = () => {
  return (
    <section
      id="projects"
      className="
        relative
        bg-[#020617]
        text-white
        py-24 px-6
        overflow-hidden
      "
    >

      {/* BACKGROUND BLUR EFFECTS */}

      <div className="absolute top-10 left-10 w-72 h-72 bg-cyan-500/10 rounded-full blur-3xl"></div>

      <div className="absolute bottom-10 right-10 w-72 h-72 bg-pink-500/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* HEADING */}

        <div className="text-center mb-20">

          <p
            className="
              text-cyan-400
              uppercase
              tracking-[6px]
              text-sm
              mb-5
              font-semibold
            "
          >
            Featured Work
          </p>

          <h1
            className="
              text-5xl md:text-7xl
              font-black
              leading-tight
            "
          >
            My AI & ML <br />

            <span
              className="
                text-transparent
                bg-clip-text
                bg-linear-to-r
                from-cyan-400
                via-violet-500
                to-pink-500
              "
            >
              Projects
            </span>

          </h1>

          <p
            className="
              text-gray-400
              mt-7
              max-w-3xl
              mx-auto
              text-lg
              leading-8
            "
          >
            Real-world Machine Learning,
            Artificial Intelligence,
            Data Science and Web Application
            projects focused on impactful solutions.
          </p>

        </div>

        {/* PROJECT GRID */}

        <div
          className="
            grid
            md:grid-cols-2
            lg:grid-cols-3
            gap-10
          "
        >

          {/* PROJECT 1 */}

          <div
            className="
              group
              bg-[#0f172a]
              rounded-3xl
              overflow-hidden
              border border-cyan-500/20
              hover:border-cyan-400
              hover:-translate-y-3
              transition-all duration-500
              hover:shadow-[0_0_40px_rgba(34,211,238,0.15)]
            "
          >

            <div className="overflow-hidden">

              <img
                src="https://images.unsplash.com/photo-1516574187841-cb9cc2ca948b?q=80&w=1200&auto=format&fit=crop"
                alt="project"
                className="
                  h-60 w-full object-cover
                  group-hover:scale-110
                  transition-all duration-700
                "
              />

            </div>

            <div className="p-7">

              <h2
                className="
                  text-3xl
                  font-bold
                  group-hover:text-cyan-300
                  transition-all
                "
              >
                Babies Birth Weight Predictor
              </h2>

              <p
                className="
                  text-gray-400
                  mt-5
                  leading-8
                "
              >
                Machine Learning healthcare project
                using Python, Flask, Scikit-learn,
                Pandas and NumPy for prediction.
              </p>

              <div className="flex gap-3 flex-wrap mt-6">

                <span className="bg-cyan-500/10 px-4 py-2 rounded-full text-cyan-300 text-sm">
                  Python
                </span>

                <span className="bg-cyan-500/10 px-4 py-2 rounded-full text-cyan-300 text-sm">
                  Flask
                </span>

                <span className="bg-cyan-500/10 px-4 py-2 rounded-full text-cyan-300 text-sm">
                  ML
                </span>

              </div>

              <div className="flex gap-4 mt-8 flex-wrap">

                <a
                  href="https://birth-weight-predictor-hj4d.onrender.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="
                    bg-cyan-500
                    px-5 py-3
                    rounded-2xl
                    font-semibold
                    hover:scale-105
                    transition-all
                  "
                >
                  Live Demo
                </a>

                <a
                  href="https://github.com/Shwet200-ai/birth-weight-predictor"
                  target="_blank"
                  rel="noreferrer"
                  className="
                    border border-cyan-400
                    px-5 py-3
                    rounded-2xl
                    font-semibold
                    hover:bg-cyan-500/10
                    transition-all
                  "
                >
                  GitHub
                </a>

              </div>

            </div>

          </div>

          {/* PROJECT 2 */}

          <div
            className="
              group
              bg-[#0f172a]
              rounded-3xl
              overflow-hidden
              border border-violet-500/20
              hover:border-violet-400
              hover:-translate-y-3
              transition-all duration-500
              hover:shadow-[0_0_40px_rgba(168,85,247,0.15)]
            "
          >

            <div className="overflow-hidden">

              <img
                src="https://images.unsplash.com/photo-1510511459019-5dda7724fd87?q=80&w=1200&auto=format&fit=crop"
                alt="project"
                className="
                  h-60 w-full object-cover
                  group-hover:scale-110
                  transition-all duration-700
                "
              />

            </div>

            <div className="p-7">

              <h2
                className="
                  text-3xl
                  font-bold
                  group-hover:text-violet-300
                  transition-all
                "
              >
                Phishing Website Classifier
              </h2>

              <p
                className="
                  text-gray-400
                  mt-5
                  leading-8
                "
              >
                Cybersecurity and Machine Learning
                based phishing website detection
                system using Python and Flask.
              </p>

              <div className="flex gap-3 flex-wrap mt-6">

                <span className="bg-violet-500/10 px-4 py-2 rounded-full text-violet-300 text-sm">
                  Python
                </span>

                <span className="bg-violet-500/10 px-4 py-2 rounded-full text-violet-300 text-sm">
                  Cybersecurity
                </span>

                <span className="bg-violet-500/10 px-4 py-2 rounded-full text-violet-300 text-sm">
                  ML
                </span>

              </div>

              <div className="flex gap-4 mt-8 flex-wrap">

                <a
                  href="#"
                  className="
                    bg-violet-500
                    px-5 py-3
                    rounded-2xl
                    font-semibold
                    hover:scale-105
                    transition-all
                  "
                >
                  Live Demo
                </a>

                <a
                  href="https://github.com/Shwet200-ai"
                  target="_blank"
                  rel="noreferrer"
                  className="
                    border border-violet-400
                    px-5 py-3
                    rounded-2xl
                    font-semibold
                    hover:bg-violet-500/10
                    transition-all
                  "
                >
                  GitHub
                </a>

              </div>

            </div>

          </div>

          {/* PROJECT 3 */}

          <div
            className="
              group
              bg-[#0f172a]
              rounded-3xl
              overflow-hidden
              border border-pink-500/20
              hover:border-pink-400
              hover:-translate-y-3
              transition-all duration-500
              hover:shadow-[0_0_40px_rgba(236,72,153,0.15)]
            "
          >

            <div className="overflow-hidden">

              <img
                src="https://images.unsplash.com/photo-1677442136019-21780ecad995?q=80&w=1200&auto=format&fit=crop"
                alt="project"
                className="
                  h-60 w-full object-cover
                  group-hover:scale-110
                  transition-all duration-700
                "
              />

            </div>

            <div className="p-7">

              <h2
                className="
                  text-3xl
                  font-bold
                  group-hover:text-pink-300
                  transition-all
                "
              >
                Quick GPT
              </h2>

              <p
                className="
                  text-gray-400
                  mt-5
                  leading-8
                "
              >
                Futuristic AI chatbot UI built
                using React and JavaScript
                with modern frontend design.
              </p>

              <div className="flex gap-3 flex-wrap mt-6">

                <span className="bg-pink-500/10 px-4 py-2 rounded-full text-pink-300 text-sm">
                  React
                </span>

                <span className="bg-pink-500/10 px-4 py-2 rounded-full text-pink-300 text-sm">
                  JavaScript
                </span>

                <span className="bg-pink-500/10 px-4 py-2 rounded-full text-pink-300 text-sm">
                  AI
                </span>

              </div>

              <div className="flex gap-4 mt-8 flex-wrap">

                <a
                  href="https://quick-gpt-ruby-tau.vercel.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="
                    bg-pink-500
                    px-5 py-3
                    rounded-2xl
                    font-semibold
                    hover:scale-105
                    transition-all
                  "
                >
                  Live Demo
                </a>

                <a
                  href="https://github.com/Shwet200-ai"
                  target="_blank"
                  rel="noreferrer"
                  className="
                    border border-pink-400
                    px-5 py-3
                    rounded-2xl
                    font-semibold
                    hover:bg-pink-500/10
                    transition-all
                  "
                >
                  GitHub
                </a>

              </div>

            </div>

          </div>

          {/* COMING SOON CARD */}

          <div
            className="
              bg-[#0f172a]
              border border-dashed border-cyan-400/30
              rounded-3xl
              flex flex-col
              items-center
              justify-center
              text-center
              p-10
              min-h-112.5
              hover:border-cyan-400
              transition-all duration-500
            "
          >

            <div
              className="
                w-24 h-24
                rounded-full
                bg-linear-to-r
                from-cyan-400
                to-violet-500
                flex items-center
                justify-center
                animate-pulse
              "
            >

              🚀

            </div>

            <h2
              className="
                text-4xl
                font-black
                mt-8
              "
            >
              More Projects <br />

              <span
                className="
                  text-transparent
                  bg-clip-text
                  bg-linear-to-r
                  from-cyan-400
                  to-pink-500
                "
              >
                Coming Soon
              </span>

            </h2>

            <p
              className="
                text-gray-400
                mt-6
                leading-8
              "
            >
              Currently building advanced
              AI, Deep Learning,
              NLP and Generative AI projects.
            </p>

          </div>

        </div>

      </div>
    </section>
  );
};

export default Projects;