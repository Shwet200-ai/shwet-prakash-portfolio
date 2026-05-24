import { Menu, X, Sparkles } from "lucide-react";
import React, { useState, useEffect } from "react";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("about");
  const [scrolled, setScrolled] = useState(false);

  const menuItems = [
    { name: "Education", href: "#education" },
    { name: "Certificates", href: "#certificates" },
    { name: "About Me", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
  ];

  // ================= SCROLL EFFECT =================
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      const sections = menuItems.map((item) =>
        document.querySelector(item.href)
      );

      sections.forEach((section, index) => {
        if (section) {
          const top = section.offsetTop - 120;
          const height = section.offsetHeight;

          if (
            window.scrollY >= top &&
            window.scrollY < top + height
          ) {
            setActiveSection(menuItems[index].href);
          }
        }
      });
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // ================= SCROLL FUNCTION =================
  const scrollToSection = (href) => {
    setIsMenuOpen(false);

    document.querySelector(href)?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* ================= HEADER ================= */}
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-[#020617]/80 backdrop-blur-xl border-b border-cyan-500/10 shadow-[0_0_30px_rgba(34,211,238,0.08)]"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-12 py-5 flex justify-between items-center">
          
          {/* ================= LOGO ================= */}
          <div
            onClick={() => scrollToSection("#about")}
            className="group cursor-pointer flex items-center gap-3"
          >
            {/* Glow Dot */}
            <div className="relative">
              <div className="absolute inset-0 bg-cyan-400 blur-xl opacity-70 group-hover:scale-125 transition duration-500 rounded-full" />

              <div className="relative w-4 h-4 bg-cyan-400 rounded-full" />
            </div>

            {/* Logo Text */}
            <h1 className="text-3xl md:text-4xl font-black tracking-wide text-white">
              PORT<span className="text-cyan-400">FOLIO</span>
            </h1>
          </div>

          {/* ================= DESKTOP NAV ================= */}
          <nav className="hidden lg:flex items-center gap-10">
            
            {/* MENU */}
            <ul className="flex items-center gap-8">
              {menuItems.map((item) => (
                <li key={item.name}>
                  <button
                    onClick={() => scrollToSection(item.href)}
                    className={`relative text-base font-medium transition-all duration-300 ${
                      activeSection === item.href
                        ? "text-cyan-400"
                        : "text-gray-300 hover:text-white"
                    }`}
                  >
                    {item.name}

                    {/* ACTIVE LINE */}
                    <span
                      className={`absolute left-0 -bottom-2 h-0.5 bg-linear-to-r from-cyan-400 to-violet-500 transition-all duration-300 ${
                        activeSection === item.href
                          ? "w-full"
                          : "w-0 group-hover:w-full"
                      }`}
                    />
                  </button>
                </li>
              ))}
            </ul>

            {/* CONTACT BUTTON */}
            <button
              onClick={() => scrollToSection("#contact")}
              className="
                group relative overflow-hidden
                bg-linear-to-r from-cyan-500 to-violet-500
                hover:scale-105
                text-white px-7 py-3 rounded-2xl
                text-base font-semibold
                shadow-[0_0_25px_rgba(34,211,238,0.35)]
                transition-all duration-500
              "
            >
              <span className="relative z-10 flex items-center gap-2">
                <Sparkles size={18} />
                Contact Me
              </span>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition duration-500" />
            </button>
          </nav>

          {/* ================= MOBILE MENU BUTTON ================= */}
          <button
            className="lg:hidden text-white relative"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <div className="absolute inset-0 bg-cyan-400 blur-xl opacity-30 rounded-full" />

            {isMenuOpen ? (
              <X size={34} className="relative z-10" />
            ) : (
              <Menu size={34} className="relative z-10" />
            )}
          </button>
        </div>
      </header>

      {/* ================= MOBILE OVERLAY ================= */}
      {isMenuOpen && (
        <div
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-40 lg:hidden"
          onClick={() => setIsMenuOpen(false)}
        />
      )}

      {/* ================= MOBILE SIDEBAR ================= */}
      <div
        className={`fixed top-0 right-0 h-full w-[85%] max-w-sm bg-[#081229]/95 backdrop-blur-2xl border-l border-cyan-500/10 z-50 transform transition-transform duration-500 lg:hidden ${
          isMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* TOP */}
        <div className="flex justify-between items-center p-6 border-b border-slate-800">
          
          <h2 className="text-2xl font-bold text-white">
            Navigation
          </h2>

          <button
            className="text-white hover:text-cyan-400 transition duration-300"
            onClick={() => setIsMenuOpen(false)}
          >
            <X size={32} />
          </button>
        </div>

        {/* MENU */}
        <ul className="flex flex-col gap-5 p-8">
          {menuItems.map((item, index) => (
            <li
              key={item.name}
              className="animate-fadeIn"
              style={{
                animationDelay: `${index * 0.1}s`,
              }}
            >
              <button
                onClick={() => scrollToSection(item.href)}
                className={`
                  w-full flex items-center justify-between
                  px-5 py-4 rounded-2xl
                  text-lg font-semibold
                  transition-all duration-300
                  ${
                    activeSection === item.href
                      ? "bg-linear-to-r from-cyan-500/20 to-violet-500/20 text-cyan-300 border border-cyan-400/20"
                      : "text-gray-300 hover:bg-white/5 hover:text-white"
                  }
                `}
              >
                {item.name}

                <span className="text-cyan-400">→</span>
              </button>
            </li>
          ))}

          {/* CONTACT BUTTON */}
          <li className="pt-6">
            <button
              onClick={() => scrollToSection("#contact")}
              className="
                w-full py-4 rounded-2xl
                bg-linear-to-r from-cyan-500 to-violet-500
                text-white text-lg font-bold
                hover:scale-105
                shadow-[0_0_30px_rgba(34,211,238,0.25)]
                transition-all duration-500
              "
            >
              Contact Me
            </button>
          </li>
        </ul>

        {/* BOTTOM GLOW */}
        <div className="absolute bottom-0 left-0 w-full h-40 bg-linear-to-t from-cyan-500/10 to-transparent blur-2xl" />
      </div>
    </>
  );
};

export default Header;