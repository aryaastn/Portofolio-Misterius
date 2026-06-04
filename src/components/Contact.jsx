
function Contact() {
  return (
    <section
      id="contact"
      className="px-6 md:px-10 py-24 bg-black text-white"
    >

      <div className="max-w-5xl mx-auto">

        {/* TITLE */}
        <div className="text-center mb-20">

          <p className="text-purple-400 uppercase tracking-[0.3em] mb-4">
            Contact
          </p>

          <h2 className="text-4xl md:text-6xl font-bold">

            Let's
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              {" "}Connect
            </span>

          </h2>

          <p className="text-zinc-400 mt-6 max-w-2xl mx-auto text-lg">

            Don't hesitate to reach out to me for collaboration,
            professional opportunities, or creative projects.
          </p>

        </div>

        {/* CONTACT CARD */}
        <div className="
          p-10
          rounded-3xl
          border border-white/10
          bg-white/5
          backdrop-blur-xl
        ">

          <div className="grid md:grid-cols-2 gap-10">


{/* LEFT */}
<div className="space-y-6">

  {/* EMAIL */}
  <a
    href="mailto:muhamadaryasetiawan@gmail.com"
    className="
      flex
      items-center
      gap-4
      p-5
      rounded-2xl
      border border-white/10
      hover:border-purple-500/30
      hover:bg-white/5
      transition
    "
  >

    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="28"
      height="28"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-purple-400"
    >

      <path d="m22 7l-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />

      <rect
        width="20"
        height="16"
        x="2"
        y="4"
        rx="2"
      />

    </svg>

    <div>

      <p className="text-zinc-500 text-sm">
        Email
      </p>

      <p className="text-white">
        
      </p>

    </div>

  </a>

  {/* PHONE */}
  <a
    href="https://wa.me/6281310861981"
    target="_blank"
    className="
      flex    
      items-center
      gap-4
      p-5
      rounded-2xl
      border border-white/10
      hover:border-cyan-500/30
      hover:bg-white/5
      transition

    "
  >

    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width="28"
      height="28"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-cyan-400"
    >

      <path
        fill="none"
        d="M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233a14 14 0 0 0 6.392 6.384"
      />

    </svg>

    <div>

      <p className="text-zinc-500 text-sm">
        WhatsApp
      </p>

      <p className="text-white">
       
      </p>

    </div>

  </a>

</div>

            {/* RIGHT */}
            <div className="space-y-6">

              {/* INSTAGRAM */}
              <a
                href="https://instagram.com/aryaastn/"
                target="_blank"
                className="
                  flex
                  items-center
                  gap-4
                  p-5
                  rounded-2xl
                  border border-white/10
                  hover:border-pink-500/30
                  hover:bg-white/5
                  transition
                "
              >

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="28"
                  height="28"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-pink-400"
                >

                  <rect
                    width="20"
                    height="20"
                    x="2"
                    y="2"
                    rx="5"
                    ry="5"
                  />

                  <path d="M16 11.37A4 4 0 1 1 12.63 8A4 4 0 0 1 16 11.37m1.5-4.87h.01" />

                </svg>

                <span>Instagram</span>

              </a>

              {/* LINKEDIN */}
              <a
                href="https://linkedin.com/in/muhamad-arya-setiawan-238a39297/"
                target="_blank"
                className="
                  flex
                  items-center
                  gap-4
                  p-5
                  rounded-2xl
                  border border-white/10
                  hover:border-cyan-500/30
                  hover:bg-white/5
                  transition
                "
              >

                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  width="28"
                  height="28"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-cyan-400"
                >

                  <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2a2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6M2 9h4v12H2z" />

                  <circle
                    cx="4"
                    cy="4"
                    r="2"
                  />

                </svg>

                <span>LinkedIn</span>

              </a>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default Contact;

