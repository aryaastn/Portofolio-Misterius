function Navbar() {

  function scrollToSection(id) {

    const section = document.getElementById(id);

    section?.scrollIntoView({
      behavior: "smooth",
    });

  }

  return (

    <nav
      className="
        fixed
        top-0
        left-0
        w-full
        z-50

        border-b
        border-white/10

        bg-black/30
        backdrop-blur-xl
      "
    >

      <div
        className="
          max-w-7xl
          mx-auto

          flex
          justify-between
          items-center

          px-6
          md:px-10

          py-5
        "
      >

        {/* LOGO */}
        <h1
          className="
            text-2xl
            font-bold
            text-white
          "
        >
          Portfolio
        </h1>

        {/* MENU */}
        <div
          className="
            hidden
            md:flex

            items-center
            gap-8

            text-sm
            uppercase
            tracking-[0.2em]
          "
        >

          <button
            onClick={() => scrollToSection("home")}
            className="
              text-zinc-400
              hover:text-white
              transition
            "
          >
            Home
          </button>

          <button
            onClick={() => scrollToSection("about")}
            className="
              text-zinc-400
              hover:text-white
              transition
            "
          >
            About
          </button>

          <button
            onClick={() => scrollToSection("skills")}
            className="
              text-zinc-400
              hover:text-white
              transition
            "
          >
            Skills
          </button>

          <button
            onClick={() => scrollToSection("projects")}
            className="
              text-zinc-400
              hover:text-white
              transition
            "
          >
            Projects
          </button>

          <button
            onClick={() => scrollToSection("experience")}
            className="
              text-zinc-400
              hover:text-white
              transition
            "
          >
            Experience
          </button>

          <button
            onClick={() => scrollToSection("contact")}
            className="
              text-zinc-400
              hover:text-white
              transition
            "
          >
            Contact
          </button>

        </div>

      </div>

    </nav>

  );

}

export default Navbar;