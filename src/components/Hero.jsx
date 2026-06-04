function Hero() {
  return (
    <section className="px-10 py-24 max-w-6xl">

      <p className="text-zinc-500 uppercase tracking-widest">
        Frontend Developer
      </p>

      <h1 className="text-7xl font-bold leading-tight mt-4">
        Build Modern <br />
        Web Experience
      </h1>

      <p className="text-zinc-400 text-xl mt-6 max-w-2xl">
        I create modern, scalable, and high-performance
        frontend applications using React ecosytsem.
      </p>

      <div className="flex gap-4 mt-10">

        <button className="bg-white text-black px-6 py-3 rounded-xl font-semibold hover:scale-105 transition">
          Get Started
        </button>

        <button className="border border-zinc-700 px-6 py-3 rounded-xl hover:bg-zinc-900 transition">
          View Projects
        </button>

      </div>

    </section>
  );
}

export default Hero;