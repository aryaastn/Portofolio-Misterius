import profileImage from "../assets/pp.jpeg";

function About() {
  return (
    <section
      id="about"
      className="px-6 md:px-10 py-24 bg-black text-white"
    >

      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT */}
        <div className="flex justify-center">

          <img
            src={profileImage}
            alt="Arya"
            className="
              w-80
              rounded-3xl
              border border-white/10
              shadow-[0_0_80px_rgba(168,85,247,0.25)]
              hover:scale-105
              transition
              duration-500
            "
          />

        </div>

        {/* RIGHT */}
        <div>

          <p className="text-purple-400 uppercase tracking-[0.3em] mb-4">
            About Me
          </p>

         <h2 className="text-4xl md:text-6xl font-bold leading-tight">

  M Arya
  <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
    {" Setiawan "}
  </span>

</h2>

<p className="text-zinc-400 mt-8 leading-relaxed text-lg">

  Equipped with a Bachelor's degree in Business Management from Universitas
Muhammadiyah Jakarta with a GPA of 3.54, I am hardworking who is highly adaptable to
dynamic work environments. I possess strong leadership qualities in driving teams towards
common goals, while also being a collaborative team player. With a high degree of curiosity,
I am dedicated to continuously expanding my knowledge and making tangible contributions.

  
</p>
          

          {/* SKILLS */}
          <div className="flex flex-wrap gap-4 mt-10">


          </div>

        </div>

      </div>

    </section>
  );
}

export default About;