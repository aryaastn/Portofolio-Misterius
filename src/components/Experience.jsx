function Experience() {

  const experiences = [
    {
      role: "HR Intern",
      company: "PT. Mechatronic Mitra Solusi",
      period: "November 2025 - May 2026",

      description:
        "Maintaining employee records, managing attendance and work schedules, and supporting payroll processing. Additionally, responsible for creating engaging content for the company's social media platforms to enhance online presence and employee engagement.",

    },

    {
      role: "Creative Team",
      company: "Ruang Kita Entertainment",
      period: "April 2025 - September 2025",

      description:
        "Responsible for creating event announcement posters, ensuring all important information is clearly communicated, conducting research and developing content ideas, and editing videos including creating event highlight reels by selecting key moments from the activities.",

    },

    {
      role: "Co-Founder",
      company: "PROPERBURG",
      period: "January 2025 - October 2025",

      description:
        "Involved in developing the business concept, creating branding materials such as logo design and packaging concepts, and designing promotional visuals to establish a strong brand identity for the local burger joint.",
    },

    {
      role: "Intern",
      company: "CV. Cakra Satya Bimantara",
      period: "May 2024 - August 2024",

      description:
        "Performing data entry into the Provisional Import Declaration web system, verifying physical item conformity with import/export documents in the temporary warehouse according to Customs regulations, and creating invoices for handling and management services.",

        
    },

    {
      role: "Custom Agent",
      company: "CV. Cakra Satya Bimantara",
      period: "June 2021 - August 2021",

      description:
        "Responsible for document verification, payment processing, and direct supervision of cargo pickup at the site. Ensuring alignment between documents and cargo, and reporting completion status to management for transportation coordination.",


        
    },
  ];

  return (
    <section
      id="experience"
      className="px-6 md:px-10 py-24 bg-black text-white"
    >

      <div className="max-w-5xl mx-auto">

        {/* TITLE */}
        <div className="text-center mb-20">

          <p className="text-purple-400 uppercase tracking-[0.3em] mb-4">
            Experience
          </p>

          <h2 className="text-4xl md:text-6xl font-bold">

            Career
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              {" "}Journey
            </span>

          </h2>

        </div>

        {/* TIMELINE */}
        <div className="relative border-l border-white/10 ml-4 space-y-16">

          {experiences.map((exp, index) => (

            <div
              key={index}
              className="relative pl-10"
            >

              {/* DOT */}
              <div className="
                absolute
                -left-[11px]
                top-2
                w-5
                h-5
                rounded-full
                bg-purple-500
                shadow-[0_0_25px_rgba(168,85,247,0.8)]
              " />

              {/* CARD */}
              <div className="
                p-8
                rounded-3xl
                bg-white/5
                border border-white/10
                backdrop-blur-xl
                hover:border-purple-500/30
                transition
                duration-300
              ">

                <p className="text-purple-400 text-sm uppercase tracking-[0.2em]">
                  {exp.period}
                </p>

                <h3 className="text-2xl font-bold mt-3">
                  {exp.role}
                </h3>

                <p className="text-zinc-400 mt-2">
                  {exp.company}
                </p>

                <p className="text-zinc-400 leading-relaxed mt-6">
                  {exp.description}
                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Experience;