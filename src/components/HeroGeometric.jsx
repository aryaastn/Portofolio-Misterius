import { motion } from "framer-motion";
import { Circle } from "lucide-react";

function Shape({
  className,
  width,
  height,
  rotate,
  gradient,
}) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: -100,
        rotate: rotate - 10,
      }}
      animate={{
        opacity: 1,
        y: 0,
        rotate,
      }}
      transition={{
        duration: 2,
      }}
      className={`absolute ${className}`}
    >
      <motion.div
        animate={{
          y: [0, 20, 0],
        }}
        transition={{
          duration: 10,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        style={{
          width,
          height,
        }}
        className="relative"
      >
        <div
          className={`
            absolute inset-0 rounded-full
            bg-gradient-to-r ${gradient} to-transparent
            border border-white/10
            backdrop-blur-xl
          `}
        />
      </motion.div>
    </motion.div>
  );
}

function HeroGeometric() {
  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black"
>

      {/* GLOW */}
      <div className="absolute inset-0 bg-gradient-to-br from-purple-500/10 via-transparent to-cyan-500/10 blur-3xl" />

      {/* FLOATING SHAPES */}
      <Shape
        width={600}
        height={140}
        rotate={12}
        gradient="from-purple-500/20"
        className="left-[-10%] top-[20%]"
      />

      <Shape
        width={500}
        height={120}
        rotate={-15}
        gradient="from-cyan-500/20"
        className="right-[-5%] top-[70%]"
      />

      <Shape
        width={300}
        height={80}
        rotate={-8}
        gradient="from-pink-500/20"
        className="left-[10%] bottom-[10%]"
      />

      {/* CONTENT */}
      <div className="relative z-23 text-center px-6">

        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-white/10 bg-white/5 backdrop-blur-xl mb-8">

          <Circle className="w-3 h-3 fill-purple-400 text-purple-400" />

          <span className="text-sm text-zinc-300 tracking-wide">
            Arya's Portfolio
          </span>

        </div>
        <div className="flex justify-center">



</div>

        <h1 className="text-5xl md:text-8xl font-bold tracking-tight leading-tight">

          <span className="bg-gradient-to-b from-white to-zinc-400 bg-clip-text text-transparent">
            Human Resources
        
          </span>

          <br />

          <span className="bg-gradient-to-r from-purple-400 via-white to-cyan-400 bg-clip-text text-transparent">
           Creative & Logistics
          </span>

        </h1>

        <p className="mt-8 text-zinc-400 text-lg md:text-xl max-w-2xl mx-auto leading-relaxed">

          
        </p>

        <div className="flex flex-col md:flex-row gap-4 justify-center items-center mt-10">

  <button
    onClick={() => {
      const section = document.getElementById("about");

      section?.scrollIntoView({
        behavior: "smooth",
      });
    }}
    className="h-14 px-8 rounded-2xl bg-white text-black font-semibold hover:scale-105 transition duration-300"
  >
    Get Started
  </button>

  <button
    onClick={() => {
      const section = document.getElementById("projects");

      section?.scrollIntoView({
        behavior: "smooth",
      });
    }}
    className="h-14 px-8 rounded-2xl border border-zinc-700 bg-zinc-900 hover:bg-zinc-800 transition duration-300"
  >
    View Projects
  </button>

</div>
      </div>

      {/* OVERLAY */}
      <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/70 pointer-events-none" />

    </section>
  );
}

export default HeroGeometric;