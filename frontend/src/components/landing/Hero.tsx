export default function Hero() {
  return (
    <section className="min-h-[90vh] bg-zinc-950 flex flex-col items-center justify-center text-center px-6">
      <p className="text-green-500 font-semibold text-lg mb-4">
        FITNESS • NUTRITION • ANALYTICS
      </p>

      <h1 className="text-6xl font-extrabold text-white leading-tight max-w-5xl">
        Smarter Fitness.
        <br />
        Powered by Data.
      </h1>

      <p className="text-zinc-400 text-xl mt-8 max-w-3xl">
        Track workouts, monitor nutrition, visualize your progress,
        and achieve your fitness goals with intelligent analytics.
      </p>

      <div className="flex gap-6 mt-12">
        <button className="bg-green-500 text-black px-8 py-4 rounded-xl font-bold hover:bg-green-400 transition">
          Get Started
        </button>

        <button className="border border-zinc-700 text-white px-8 py-4 rounded-xl hover:bg-zinc-900 transition">
          Learn More
        </button>
      </div>
    </section>
  );
}