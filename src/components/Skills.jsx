function Skills() {

  const skills = [
  "Leadership",
  "Teamwork",
  "Critical Thinking",
  "Time Management",
  "Microsoft Excel",
  "Microsoft Word",
  "Google Sheets",
  "Adobe Photoshop",
  "Adobe Illustrator",
  "Canva",
  "CapCut",
  "Attention to Detail",
  "Payroll Administration",
  "HR Administration",
  "Quick Adaptability",
  "Fast Learner",
];

  return (
    <section
      id="skills"
      className="px-6 md:px-10 py-24 bg-black text-white"
    >

      <div className="max-w-6xl mx-auto">

        {/* TITLE */}
        <div className="text-center mb-16">

          <p className="text-purple-400 uppercase tracking-[0.3em] mb-4">
            Skills
          </p>

          <h2 className="text-4xl md:text-6xl font-bold">

            Personal & 
            <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              {" "}Professional Skills
            </span>

          </h2>

          <p className="text-zinc-400 mt-6 max-w-4xl mx-auto text-lg">

            Experienced in HR administration, payroll,
            and company operations, including managing attendance,
            work schedules, and employee data. Proficient in using Microsoft Office,
            Google Workspace, Adobe Photoshop, Canva, and other digital tools to support operational and creative activities.

          </p>

        </div>

        {/* SKILL GRID */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {skills.map((skill, index) => (

            <div
              key={index}
              className="
                group
                p-6
                rounded-3xl
                bg-white/5
                border border-white/10
                hover:border-purple-500/30
                hover:-translate-y-2
                hover:bg-white/10
                transition
                duration-300
                backdrop-blur-xl
              "
            >

              <h3 className="text-lg font-semibold group-hover:text-purple-300 transition">
                {skill}
              </h3>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Skills;