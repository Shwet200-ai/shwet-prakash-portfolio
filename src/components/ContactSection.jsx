import React, { useRef } from "react";
import emailjs from "@emailjs/browser";
import {
  FaEnvelope,
  FaPhone,
  FaLinkedin,
  FaGithub,
  FaPaperPlane,
} from "react-icons/fa";

const ContactSection = () => {

  const form = useRef();

  // ================= EMAIL FUNCTION =================

  const sendEmail = (e) => {

    e.preventDefault();

    emailjs
      .sendForm(
        "service_dixkyyl",
        "__ejs-test-mail-service__",
        form.current,
        "M4LK6ATP5NeZW7RsA"
      )

      .then(
        () => {

          alert("Message Sent Successfully 🚀");

          form.current.reset();

        },

        () => {

          alert("Something went wrong ❌");

        }
      );
  };

  // ================= CONTACT INFO =================

  const contactInfo = [

    {
      id: 1,
      icon: <FaEnvelope />,
      title: "Email",
      value: "shwetprakash04092006@gmail.com",
      link: "mailto:shwetprakash04092006@gmail.com",
      color: "from-cyan-400 to-blue-500",
    },

    {
      id: 2,
      icon: <FaPhone />,
      title: "Phone",
      value: "+91 8292052806",
      link: "tel:+918292052806",
      color: "from-violet-500 to-fuchsia-500",
    },

    {
      id: 3,
      icon: <FaLinkedin />,
      title: "LinkedIn",
      value: "linkedin.com/in/shwet-prakash-b13566299",
      link: "https://www.linkedin.com/in/shwet-prakash-b13566299",
      color: "from-blue-500 to-cyan-500",
    },

    {
      id: 4,
      icon: <FaGithub />,
      title: "GitHub",
      value: "github.com/Shwet200-ai",
      link: "https://github.com/Shwet200-ai",
      color: "from-pink-500 to-rose-500",
    },

  ];

  return (

    <section
      id="contact"
      className="
        relative
        bg-[#020617]
        text-white
        py-28 px-6
        overflow-hidden
      "
    >

      {/* BACKGROUND EFFECTS */}

      <div className="absolute top-0 left-0 w-[350px] h-[350px] bg-cyan-500/10 rounded-full blur-3xl"></div>

      <div className="absolute bottom-0 right-0 w-[350px] h-[350px] bg-violet-500/10 rounded-full blur-3xl"></div>

      <div className="max-w-7xl mx-auto relative z-10">

        {/* HEADING */}

        <div className="text-center mb-24">

          <p
            className="
              text-cyan-400
              uppercase
              tracking-[8px]
              text-sm
              mb-5
              font-semibold
            "
          >
            LET'S CONNECT
          </p>

          <h1
            className="
              text-5xl md:text-7xl
              font-black
              leading-tight
            "
          >
            Contact <br />

            <span
              className="
                text-transparent
                bg-clip-text
                bg-gradient-to-r
                from-cyan-400
                via-violet-500
                to-pink-500
              "
            >
              Me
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
            Open for AI, Machine Learning,
            Data Science internships,
            collaborations and research opportunities.
          </p>

        </div>

        {/* MAIN GRID */}

        <div
          className="
            grid
            lg:grid-cols-2
            gap-12
            items-start
          "
        >

          {/* LEFT SIDE */}

          <div className="space-y-8">

            {contactInfo.map((item) => (

              <a
                key={item.id}
                href={item.link}
                target="_blank"
                rel="noreferrer"
                className="
                  group
                  relative
                  flex items-center
                  gap-6
                  bg-[#0f172a]
                  border border-white/10
                  rounded-3xl
                  p-6
                  overflow-hidden
                  hover:border-cyan-400/50
                  hover:-translate-y-2
                  transition-all duration-500
                  hover:shadow-[0_0_35px_rgba(34,211,238,0.15)]
                "
              >

                {/* ICON */}

                <div
                  className={`
                    w-16 h-16
                    rounded-2xl
                    flex items-center justify-center
                    text-3xl text-white
                    bg-gradient-to-r ${item.color}
                    shadow-lg
                    group-hover:scale-110
                    group-hover:rotate-6
                    transition-all duration-500
                  `}
                >

                  {item.icon}

                </div>

                {/* TEXT */}

                <div>

                  <h2
                    className="
                      text-2xl
                      font-bold
                      group-hover:text-cyan-300
                      transition-all
                    "
                  >
                    {item.title}
                  </h2>

                  <p
                    className="
                      text-gray-400
                      mt-2
                      break-all
                    "
                  >
                    {item.value}
                  </p>

                </div>

              </a>

            ))}

          </div>

          {/* RIGHT SIDE FORM */}

          <div
            className="
              bg-[#0f172a]
              border border-white/10
              rounded-[40px]
              p-8 md:p-10
              backdrop-blur-xl
              shadow-2xl
            "
          >

            <h2
              className="
                text-4xl
                font-black
                mb-3
              "
            >
              Send Message 🚀
            </h2>

            <p className="text-gray-400 mb-10 leading-7">
              Fill the form and your message will directly
              arrive in my email inbox instantly.
            </p>

            <form
              ref={form}
              onSubmit={sendEmail}
              className="space-y-6"
            >

              {/* NAME */}

              <div>

                <label className="text-gray-300 mb-3 block">
                  Full Name
                </label>

                <input
                  type="text"
                  name="user_name"
                  required
                  placeholder="Enter your name"
                  className="
                    w-full
                    bg-[#020617]
                    border border-white/10
                    rounded-2xl
                    px-5 py-4
                    outline-none
                    focus:border-cyan-400
                    transition-all
                  "
                />

              </div>

              {/* EMAIL */}

              <div>

                <label className="text-gray-300 mb-3 block">
                  Email Address
                </label>

                <input
                  type="email"
                  name="user_email"
                  required
                  placeholder="Enter your email"
                  className="
                    w-full
                    bg-[#020617]
                    border border-white/10
                    rounded-2xl
                    px-5 py-4
                    outline-none
                    focus:border-cyan-400
                    transition-all
                  "
                />

              </div>

              {/* MESSAGE */}

              <div>

                <label className="text-gray-300 mb-3 block">
                  Message
                </label>

                <textarea
                  rows="6"
                  name="message"
                  required
                  placeholder="Write your message..."
                  className="
                    w-full
                    bg-[#020617]
                    border border-white/10
                    rounded-2xl
                    px-5 py-4
                    outline-none
                    focus:border-cyan-400
                    transition-all
                    resize-none
                  "
                ></textarea>

              </div>

              {/* BUTTON */}

              <button
                type="submit"
                className="
                  w-full
                  py-4
                  rounded-2xl
                  font-bold
                  text-lg
                  flex items-center
                  justify-center
                  gap-3
                  bg-gradient-to-r
                  from-cyan-500
                  via-violet-500
                  to-pink-500
                  hover:scale-[1.02]
                  transition-all duration-500
                  shadow-lg
                "
              >

                Send Message

                <FaPaperPlane />

              </button>

            </form>

          </div>

        </div>

        {/* FOOTER */}

        <div
          className="
            text-center
            mt-24
            border-t border-white/10
            pt-10
          "
        >

          <h2
            className="
              text-3xl md:text-4xl
              font-black
            "
          >
            Let's Build Something <br />

            <span
              className="
                text-transparent
                bg-clip-text
                bg-linear-to-r
                from-cyan-400
                to-pink-500
              "
            >
              Intelligent Together 🚀
            </span>

          </h2>

          <p className="text-gray-400 mt-5 text-lg">
            © 2026 Shwet Prakash • AI • Data Science • ML
          </p>

        </div>

      </div>

    </section>
  );
};

export default ContactSection;