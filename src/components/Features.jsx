import FeatureCard from "./FeatureCard";

function Features() {
  return (
    <section
      id="features" 
      className="px-10 pb-24">

      <h1 className="text-5xl font-bold mb-10">
        Features
      </h1>

      <div className="grid grid-cols-3 gap-6">

        <FeatureCard
          title="Fast Performance"
          desc="Optimized modern frontend architecture."
        />

        <FeatureCard
          title="Responsive Design"
          desc="Perfect on desktop, tablet, and mobile."
        />

        <FeatureCard
          title="Modern Stack"
          desc="Built using React and Tailwind ecosystem."
        />

      </div>

    </section>
  );
}

export default Features;