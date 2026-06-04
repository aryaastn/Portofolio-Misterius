function Stats() {
  return (
    <section
      id="stats"
      className="grid grid-cols-3 gap-6 px-10 pb-20">

      <div className="bg-zinc-900 p-8 rounded-2xl hover:bg-zinc-800 transition">
        <h2 className="text-4xl font-bold">300</h2>
        <p className="text-zinc-400 mt-2">
          Cara Jadi Gantengan
        </p>
      </div>

      <div className="bg-zinc-900 p-8 rounded-2xl hover:bg-zinc-800 transition">
        <h2 className="text-4xl font-bold">5K</h2>
        <p className="text-zinc-400 mt-2">
          Teknik Ganteng 
        </p>
      </div>

      <div className="bg-zinc-900 p-8 rounded-2xl hover:bg-zinc-800 transition">
        <h2 className="text-4xl font-bold">99%</h2>
        <p className="text-zinc-400 mt-2">
          Pasti Sukses Kalo Ikutin Cara dan Tekniknya
        </p>
      </div>

    </section>
  );
}

export default Stats;